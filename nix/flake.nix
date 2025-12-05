{
  description = "A basic flake for Node.js development in Nix and NixOS";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";
    utils.url = "github:limwa/nix-flake-utils";

    # Needed for shell.nix
    flake-compat.url = "github:edolstra/flake-compat";
  };

  outputs = {
    self,
    nixpkgs,
    utils,
    ...
  }:
    utils.lib.mkFlakeWith {
      forEachSystem = system: {
        outputs = utils.lib.forSystem self system;

        pkgs = import nixpkgs {
          inherit system;
        };
      };
    } {
      formatter = {pkgs, ...}: pkgs.alejandra;

      packages = let
        mkAlias = cmd: {pkgs, ...}:
          pkgs.writeShellApplication {
            name = cmd;
            text = ''
              cd "$(git rev-parse --show-toplevel)"
              node --run "${cmd}" -- "$@"
            '';
          };
      in
        utils.lib.invokeAttrs {
          nx-alias = mkAlias "nx";
          nx-cloud-alias = mkAlias "nx-cloud";
        };

      devShells = utils.lib.invokeAttrs {
        default = {outputs, ...}: outputs.devShells.nodejs24;

        # Node.js v20 development shell
        nodejs20 = {
          pkgs,
          outputs,
          ...
        }:
          pkgs.mkShell {
            meta.description = "A development shell with Node.js v20";

            packages = with pkgs; [
              nodejs_20
              corepack_20
              outputs.packages.nx-alias
              outputs.packages.nx-cloud-alias
            ];
          };

        # Node.js v22 development shell
        nodejs22 = {
          pkgs,
          outputs,
          ...
        }:
          pkgs.mkShell {
            meta.description = "A development shell with Node.js v22";

            packages = with pkgs; [
              nodejs_22
              corepack_22
              outputs.packages.nx-alias
              outputs.packages.nx-cloud-alias
            ];
          };

        # Node.js v24 development shell
        nodejs24 = {
          pkgs,
          outputs,
          ...
        }:
          pkgs.mkShell {
            meta.description = "A development shell with Node.js v24";

            packages = with pkgs; [
              nodejs_24
              corepack_24
              outputs.packages.nx-alias
              outputs.packages.nx-cloud-alias
            ];
          };

        # Node.js v25 development shell
        nodejs25 = {
          pkgs,
          outputs,
          ...
        }:
          pkgs.mkShell {
            meta.description = "A development shell with Node.js v25";

            packages = with pkgs; [
              nodejs_25
              corepack_25
              outputs.packages.nx-alias
              outputs.packages.nx-cloud-alias
            ];
          };

        # Nix LSP environment
        nix = {pkgs, ...}: pkgs.mkShellNoCC {
          meta.description = "Nix LSP environment";

          packages = with pkgs; [
            nixd
            nil
          ];
        };
      };
    };
}
