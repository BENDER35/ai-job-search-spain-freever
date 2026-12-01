# AI Job Search

[Español](README.md) · [English](README_EN.md) · [Bable/Asturianu](README_AST.md) · [Guía ES](GUIA_DIDACTICA.md) · [Guía EN](GUIA_DIDACTICA_EN.md) · [Guía AST](GUIA_DIDACTICA_AST.md)

> Documentación en castellán, inglés y bable/asturianu.

## Descripción

The job search that runs on your machine.

## Ficheros principales

- `salary_lookup.py`
- `tests/test_add_portal_command.py`
- `tests/test_add_template_build_dir.py`
- `tests/test_apply_host_check.py`
- `tests/test_apply_page_count.py`
- `tests/test_apply_records_application.py`
- `tests/test_changelog_structure.py`
- `tests/test_check_framework_version.py`
- `tests/test_check_platform.py`
- `tests/test_check_upstream_updates.py`
- `tests/test_company_research_cache.py`
- `tests/test_convert_salary_excel.py`


## Requisitos

- Git y un terminal con Bash (Linux, macOS o WSL).
- Python 3 o PowerShell, según el script.
- Permisos d’execución: `chmod +x *.sh`.

## Instalación

```bash
git clone https://github.com/BENDER35/ai-job-search-spain-freever.git
cd ai-job-search-spain-freever
chmod +x *.sh scripts/*.sh 2>/dev/null || true
```

## Usu

```bash
/setup          /scrape              /apply <url>
|                |                     |
v                v                     v
Fill in        Search job           Evaluate fit
your profile   portals              Score & recommend
Profile        Present matches      Draft CV + Cover Letter
```

Usa siempres `--help` pa ver les opciones reales.

## Espeyu automáticu

Sincronización bidireccional GitHub ↔ GitLab con GitHub Actions y GitLab CI. Los tokens guárden(se) como secretos (`GITLAB_TOKEN` en GitHub, `GH_TOKEN` en GitLab).

- GitHub: `BENDER35/ai-job-search-spain-freever`
- GitLab: `BENDER_5000/ai-job-search-spain-freever`

Pa forzar una sincronización manual, executa `scripts/mirror-to-gitlab.sh` o `scripts/mirror-to-github.sh`.

## Llicencia

Mira el ficheru `LICENSE` del repositoriu.

## Usu en Windows

- **WSL2 (recomendáu):** executar `wsl --install`, abrir Ubuntu y executar los scripts `.sh` como en Linux.
- **PowerShell nativu:** los scripts d’espeyu tienen versión `.ps1` en `scripts/`:

```powershell
$env:GITLAB_TOKEN = "el-to-token-de-gitlab"
.\scripts\mirror-to-gitlab.ps1
$env:GH_TOKEN = "el-to-token-de-github"
.\scripts\mirror-to-github.ps1
```

- Si’l script principal ye solo Bash, executalu dende WSL o Git Bash.


## Usu n'Android

- **Termux (recomendáu):** instala Termux dende F-Droid y executa `pkg update && pkg install git openssh`; dempués clona’l repositoriu con `git clone <url>`.
- **Scripts d’espeyu pa Termux:** tan en `scripts/` col sufixu `.termux.sh`:

```bash
export GITLAB_TOKEN="el-to-token-de-gitlab"
./scripts/mirror-to-gitlab.termux.sh
export GH_TOKEN="el-to-token-de-github"
./scripts/mirror-to-github.termux.sh
```

- Los scripts `.sh` orixinales tamién funcionen en Termux. Si una ferramienta rique escritoriu, usa `proot-distro install ubuntu`.


## Versión de Windows (.NET)

L’espeyu tamién ta implementáu en C#/.NET 10 en `dotnet/MirrorNet`:

```powershell
cd dotnet\MirrorNet
dotnet publish -c Release -r win-x64 --self-contained false
$env:GITLAB_TOKEN = "el-to-token-de-gitlab"
.\bin\Release\net10.0\win-x64\publish\MirrorNet.exe --to=gitlab
$env:GH_TOKEN = "el-to-token-de-github"
.\bin\Release\net10.0\win-x64\publish\MirrorNet.exe --to=github
```

Los repositorios de destino vienen configuraos en `mirror.json`; tamién puedes indicar `--repo=owner/name.git`.
