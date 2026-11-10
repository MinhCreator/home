// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en">
        <head>
          <title>Homepage</title>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta
            name="description"
            content="A customizable personal homepage with a clock, date, fast search shortcuts, and a configurable widget dashboard."
          />

          <meta property="og:type" content="website" />
          <meta property="og:title" content="Homepage" />
          <meta
            property="og:description"
            content="A customizable personal homepage with a clock, date, fast search shortcuts, and a configurable widget dashboard."
          />
          <meta property="og:url" content="https://home.d6f4e5.me/" />
          <meta property="og:image" content="https://home.d6f4e5.me/example.png" />
          <meta property="og:image:alt" content="Example of the customized homepage" />

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Homepage" />
          <meta
            name="twitter:description"
            content="A customizable personal homepage with a clock, date, fast search shortcuts, and a configurable widget dashboard."
          />
          <meta name="twitter:image" content="https://home.d6f4e5.me/example.png" />

          <link rel="preconnect" href="https://fonts.googleapis.com"></link>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></link>
          <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"></link>

          <link rel="preconnect" href="https://fonts.googleapis.com"></link>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></link>
          <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Noto+Sans:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"></link>
          {/* <link rel="icon" href="/favicon.ico" /> */}
          <style id="style"></style>
          {assets}
        </head>
        <body>
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
));
