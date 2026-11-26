-- Direito Contratual deixa de ser área do site e dá lugar a Direito Imobiliário.

-- Categoria dos artigos acompanha as áreas (nenhum artigo usava "Contratual").
alter type public.area_artigo rename value 'Contratual' to 'Imobiliário';

-- A linha antiga fica guardada, só sai do ar (a rota redireciona em next.config.ts).
update public.practice_areas
set published = false
where slug = 'direito-contratual';

-- Especialidade da Dra. Luiza Gonçalo em "Nosso Time".
update public.team_members
set practice_areas = array_replace(
      practice_areas,
      'Direito Civil, Contratual e do Agronegócio',
      'Direito Civil, Imobiliário e do Agronegócio'
    ),
    practice = replace(practice, 'Direito Contratual', 'Direito Imobiliário')
where name = 'Luiza Gonçalo';
