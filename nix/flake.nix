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

      devShells = utils.lib.invokeAttrs {
        default = {outputs, ...}: outputs.devShells.nodejs24;

        # Node.js v20 development shell
        nodejs20 = {pkgs, ...}:
          pkgs.mkShell {
            meta.description = "A development shell with Node.js v20";

            packages = with pkgs; [
              nodejs_20
              corepack_20
            ];
          };

        # Node.js v22 development shell
        nodejs22 = {pkgs, ...}:
          pkgs.mkShell {
            meta.description = "A development shell with Node.js v22";

            packages = with pkgs; [
              nodejs_22
              corepack_22
            ];
          };

        # Node.js v24 development shell
        nodejs24 = {pkgs, ...}:
          pkgs.mkShell {
            meta.description = "A development shell with Node.js v24";

            packages = with pkgs; [
              nodejs_24
              corepack_24
            ];
          };
      };
    };
}
