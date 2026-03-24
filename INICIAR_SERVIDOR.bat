@echo off
title Servidor - Baiano Utilidades
echo.
echo ==========================================
echo   BAIANO UTILIDADES - Servidor Local
echo ==========================================
echo.
echo Iniciando servidor na porta 8000...
echo.
echo Acesse no navegador:
echo   Catalogo: http://localhost:8000
echo   Admin:    http://localhost:8000/admin.html
echo.
echo Para parar o servidor, feche esta janela.
echo ==========================================
echo.
python -m http.server 8000
pause
