
% Estructura: juego(nombre, caracteristicas(genero, plataforma, dificultad))
juego(valorant, caracteristicas(shooter, pc, alta)).
juego(elden_ring, caracteristicas(rpg, multiplataforma, alta)).
juego(stardew_valley, caracteristicas(simulacion, multiplataforma, baja)).
juego(cuphead, caracteristicas(plataformas, multiplataforma, alta)).
juego(fifa, caracteristicas(deportes, multiplataforma, baja)).
juego(league_of_legends, caracteristicas(moba, pc, alta)).
juego(resident_evil, caracteristicas(rpg, multiplataforma, media)).
juego(hollow_knight, caracteristicas(plataforma, multiplataforma, media)).
juego(minecraft, caracteristicas(mundo_abierto, multiplataforma, alta)).
juego(gta, caracteristicas(mundo_abierto, multiplataforma, baja)).
juego(chess, caracteristicas(estrategia, pc, alta)).
juego(age_of_empires, caracteristicas(estrategia, multiplataforma, media)).

% ==========================================
% SECCIÓN 2: REGLAS
% ==========================================
% Regla para juegos de reto extremo
es_para_tryhards(X) :- 
    juego(X, caracteristicas(_, _, alta)).

% Regla de recomendación simple
sugerir(J, G) :- 
    juego(J, caracteristicas(G, _, _)).

% ==========================================
% SECCIÓN 3: LISTAS Y RECURSIVIDAD
% ==========================================
% Filtrar una lista de juegos por plataforma
% Caso base: Una lista vacía devuelve una lista vacía
filtrar_por_plataforma([], _, []).

% Caso recursivo 1: El juego coincide con la plataforma buscada
filtrar_por_plataforma([H|T], P, [H|Resto]) :-
    juego(H, caracteristicas(_, P, _)), !,
    filtrar_por_plataforma(T, P, Resto).

% Caso recursivo 2: El juego NO coincide, seguimos con el resto de la lista
filtrar_por_plataforma([_|T], P, Resto) :-
    filtrar_por_plataforma(T, P, Resto).