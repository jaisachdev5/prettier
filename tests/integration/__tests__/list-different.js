test.each(["--check", "--list-different"])(
  "%s exits with 2 for invalid syntax on stdin",
  async (flag) => {
    const { status, stdout, stderr } = await runCli(
      "cli/with-shebang",
      [flag, "--parser", "babel"],
      { input: "function foo) {}" },
    );
    expect(status).toBe(2);
    expect(stdout).toBe("");
    expect(stderr).toContain("Unexpected token");
  },
);

test("reports a plugin parser's syntax error without location information", async () => {
  const { status, stderr } = await runCli(
    "cli/with-shebang",
    [
      "--list-different",
      "--plugin",
      "../../plugins/languages/syntax-error.js",
      "--parser",
      "syntax-error",
    ],
    { input: "invalid" },
  );
  expect(stderr).toContain("Invalid input");
  expect(status).toBe(2);
});

describe("checks stdin with --list-different", () => {
  runCli("cli/with-shebang", ["--list-different", "--parser", "babel"], {
    input: "0",
  }).test({
    stdout: "(stdin)",
    stderr: "",
    status: "non-zero",
  });
});

describe("checks stdin with -l (alias for --list-different)", () => {
  runCli("cli/with-shebang", ["-l", "--parser", "babel"], {
    input: "0",
  }).test({
    stdout: "(stdin)",
    stderr: "",
    status: "non-zero",
  });
});

describe("--list-different works in CI just as in a non-TTY mode", () => {
  const result0 = runCli(
    "cli/write",
    ["--list-different", "formatted.js", "unformatted.js"],
    {
      stdoutIsTTY: true,
      ci: true,
    },
  ).test({
    status: 1,
  });

  const result1 = runCli(
    "cli/write",
    ["--list-different", "formatted.js", "unformatted.js"],
    {
      stdoutIsTTY: false,
    },
  ).test({
    status: 1,
  });

  test("Should be the same", async () => {
    expect(await result0.stdout).toBe(await result1.stdout);
  });
});
