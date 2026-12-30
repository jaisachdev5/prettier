export const parsers = {
  "syntax-error": {
    astFormat: "estree",
    parse() {
      throw new SyntaxError("Invalid input");
    },
  },
};
