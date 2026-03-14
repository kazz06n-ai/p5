-- Create profiles
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  role text default 'student' check (role in ('student', 'admin')),
  full_name text,
  department text,
  created_at timestamptz default now()
);

-- RLS
alter table profiles enable row level security;
create policy "Users can view their own profile" on profiles for select using ( auth.uid() = id );
create policy "Admins can view all profiles" on profiles for select using ( 
  (select role from profiles where id = auth.uid()) = 'admin'
);
create policy "Admins can update all profiles" on profiles for update using ( 
  (select role from profiles where id = auth.uid()) = 'admin'
);
create policy "Users can update their own profile" on profiles for update using ( auth.uid() = id );

-- Create trigger to automatically create profile on signup
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- Create subjects
create table subjects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  code text not null,
  name text not null,
  credits int default 3,
  created_at timestamptz default now()
);

alter table subjects enable row level security;
create policy "Users can manage their own subjects" on subjects for all using ( auth.uid() = user_id );

-- Create grades
create table grades (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  subject_id uuid references subjects(id) on delete cascade not null,
  score numeric not null,
  type text not null,
  created_at timestamptz default now()
);

alter table grades enable row level security;
create policy "Users can manage their own grades" on grades for all using ( auth.uid() = user_id );

-- Create attendance
create table attendance (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  subject_id uuid references subjects(id) on delete cascade not null,
  date date not null,
  status text not null check (status in ('present', 'absent', 'late')),
  created_at timestamptz default now()
);

alter table attendance enable row level security;
create policy "Users can manage their own attendance" on attendance for all using ( auth.uid() = user_id );

-- Create notes
create table notes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  subject_id uuid references subjects(id) on delete cascade,
  title text not null,
  content text not null,
  summary text,
  created_at timestamptz default now()
);

alter table notes enable row level security;
create policy "Users can manage their own notes" on notes for all using ( auth.uid() = user_id );
