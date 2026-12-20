import { Hono } from 'hono';
import { jsxRenderer } from 'hono/jsx-renderer';

const app = new Hono();

// Wraps every page rendered with c.render() in a full HTML document.
// jsxRenderer adds the doctype by default.
app.use(
  jsxRenderer(({ children }) => (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>AgentClinic</title>
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body>
        <main>{children}</main>
      </body>
    </html>
  )),
);

app.get('/', (c) => c.render(<h1>AgentClinic is open</h1>));

export default app;
