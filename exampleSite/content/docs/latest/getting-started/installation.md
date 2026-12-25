---
title: Installation
weight: 1
---

**Hudocs** is a documentation theme for [Hugo](https://gohugo.io/) focused on multi-version documentation, allowing you to document multiple versions of a project within a single site.

Ultra lightweight — zero initial configuration.

## Prerequisites

Before installing Hudocs, make sure you have:

* **Hugo** `0.164.0` or higher (standard edition; no Extended build or Dart Sass required).
  * Hudocs compiles its native CSS stylesheets using Hugo's built-in `css.Build`.
  * Verify the installed version with `hugo version`.
* **Git** installed and available in the terminal to clone the repository or manage submodules.
* **Go** installed and available in the terminal (only required if installing via Hugo Modules).

## Installation

You can install Hudocs using any of the following three methods. **Hugo Modules** is the recommended method for modern Hugo development.

### Hugo Modules (Recommended)

Hugo Modules lets you manage Hudocs as a Go dependency without manually tracking theme files or submodules.

{{< steps >}}
1. ### Initialize the module

   Initialize your site's module, replacing the path with your repository's:

   ```bash
   hugo mod init github.com/your-username/my-docs
   ```

2. ### Add Hudocs

   Add Hudocs to `hugo.toml`:

   ```toml
   theme = "github.com/zkreations/hudocs/v3"
   ```

3. ### Download the module

   Download Hudocs and its dependencies:

   ```bash
   hugo mod get github.com/zkreations/hudocs/v3
   ```
{{< /steps >}}

### Git Submodule

A submodule lets you keep the Hudocs code separate from your site repository and pin it to a specific commit:

```bash
git submodule add https://github.com/zkreations/hudocs themes/hudocs
```

Then add the theme to `hugo.toml`:

```toml
theme = "hudocs"
```

### Direct Clone

You can clone Hudocs directly into `themes/` if you need to modify its source code:

```bash
git clone https://github.com/zkreations/hudocs themes/hudocs
```

Then add the theme to `hugo.toml`:

```toml
theme = "hudocs"
```

## Updating

Update Hudocs depending on your installation method:

### Hugo Modules

To update to the latest version of the module:

```bash
hugo mod get -u github.com/zkreations/hudocs/v3
```

### Git Submodule

To update the submodule to the latest remote commit:

```bash
git submodule update --remote --merge
```

### Direct Clone

To pull the latest changes into the theme directory:

```bash
git -C themes/hudocs pull
```

## Example Site

The `exampleSite` directory contains a configuration and content you can use as a starting point.

When using Git Submodules or Direct Clone, copy the example files directly from the `themes/` directory:

{{< steps >}}
1. ### Copy the example files

   Copy the example configuration and content to the root of your project:

   ```bash
   cp themes/hudocs/exampleSite/hugo.toml .
   cp -R themes/hudocs/exampleSite/content .
   ```

   If you installed via Hugo Modules, you can download or copy these files directly from the [GitHub repository](https://github.com/zkreations/hudocs/tree/main/exampleSite).

2. ### Start the server

   Start the development server:

   ```bash
   hugo server
   ```

3. ### Open the site

   Open `http://localhost:1313/` in your browser.
{{< /steps >}}

## Next Steps

See the [Configuration](/docs/latest/getting-started/configuration/) guide to set up theme options, branding, and multilingual support.