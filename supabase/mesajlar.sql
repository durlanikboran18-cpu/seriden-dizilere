-- =========================================================
-- Seriden Dizilere · İletişim formu mesajları
-- Supabase panelinde: SQL Editor → New query → yapıştır → Run
-- (Algoritma Ekspresi tablolarına dokunmaz, yanına yeni tablo ekler.)
-- =========================================================

create table if not exists public.mesajlar (
  id        bigint generated always as identity primary key,
  ad        text not null check (char_length(ad) between 1 and 60),
  eposta    text not null check (char_length(eposta) between 5 and 80 and eposta ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  konu      text not null check (char_length(konu) between 1 and 60),
  mesaj     text not null check (char_length(mesaj) between 10 and 1500),
  tarih     timestamptz not null default now(),
  okundu    boolean not null default false
);

-- Ziyaretçiler tabloyu doğrudan okuyamaz ya da değiştiremez.
-- Mesajları yalnızca sen Supabase panelinden görürsün.
alter table public.mesajlar enable row level security;
revoke all on public.mesajlar from anon, authenticated;

-- Mesaj gönderme fonksiyonu (sitedeki form bunu çağırır)
create or replace function public.mesaj_gonder(p_ad text, p_eposta text, p_konu text, p_mesaj text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  yeni_id bigint;
begin
  -- Basit spam koruması: aynı adresten saatte en fazla 5 mesaj
  if (select count(*) from public.mesajlar
      where lower(eposta) = lower(trim(p_eposta)) and tarih > now() - interval '1 hour') >= 5 then
    raise exception 'LIMIT' using errcode = 'P0001';
  end if;

  insert into public.mesajlar (ad, eposta, konu, mesaj)
  values (trim(p_ad), trim(p_eposta), trim(p_konu), trim(p_mesaj))
  returning id into yeni_id;
  return yeni_id;
end;
$$;

revoke all on function public.mesaj_gonder(text, text, text, text) from public;
grant execute on function public.mesaj_gonder(text, text, text, text) to anon, authenticated;

-- Gelen kutusu görünümü (yalnızca panelden): en yeni mesaj en üstte
create or replace view public.gelen_kutusu with (security_invoker = true) as
  select id, tarih, ad, eposta, konu, mesaj, okundu
  from public.mesajlar
  order by tarih desc;
revoke all on public.gelen_kutusu from anon, authenticated;
