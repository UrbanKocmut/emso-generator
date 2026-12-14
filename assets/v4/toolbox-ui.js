(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // assets/js/tool-registry.js
  var require_tool_registry = __commonJS({
    "assets/js/tool-registry.js"(exports, module) {
      (function(root2) {
        "use strict";
        const tools3 = [
          {
            id: "emso",
            path: "emso/",
            title: "Generator EM\u0160O",
            name: "EM\u0160O",
            subtitle: "Generator",
            group: "generate",
            caption: "Generator \u0161tevilk",
            rival: "vat",
            pitch: "Ustvari testne \u0161tevilke za svoj obrazec.",
            description: "Testni slovenski identifikatorji z veljavno kontrolo ter izbiro datuma in spola."
          },
          {
            id: "vat",
            path: "davcna-stevilka/",
            title: "Generator SI DDV",
            name: "SI DDV",
            subtitle: "Generator",
            group: "generate",
            caption: "Dav\u010Dne \u0161tevilke",
            rival: "emso",
            pitch: "Preizkusi obrazec s testno dav\u010Dno \u0161tevilko.",
            description: "Izmi\u0161ljene slovenske dav\u010Dne \u0161tevilke, ki prestanejo kontrolo po modulu 11."
          },
          {
            id: "jwt",
            path: "jwt/",
            title: "Preverjanje JWT",
            name: "JWT",
            subtitle: "Preverjanje",
            group: "code",
            caption: "Preverjanje \u017Eetona",
            rival: "jwt-generator",
            pitch: "Preveri podpis in veljavnost \u017Eetona.",
            description: "Raz\u010Dlenite zahtevke, preverite \u010Dasovno veljavnost in podpis z Web Crypto."
          },
          {
            id: "json",
            path: "json/",
            title: "Formatiranje JSON",
            name: "JSON",
            subtitle: "Formatiranje",
            group: "code",
            caption: "Oblikovanje podatkov",
            rival: "xml",
            pitch: "Razvozlaj \u0161e tako zapleten JSON.",
            description: "Prilepite strnjen JSON in takoj dobite \u010Dist, berljiv izpis."
          },
          {
            id: "qif",
            path: "sparkasse-csv-qif/",
            title: "Sparkasse CSV v QIF",
            name: "CSV/QIF",
            subtitle: "Pretvornik Sparkasse",
            group: "files",
            caption: "Pretvornik Sparkasse",
            rival: "pdf",
            pitch: "Pretvori izpiske Sparkasse v QIF.",
            description: "Lokalno pretvorite izvoze transakcij Sparkasse v datoteke QIF za uvoz."
          },
          {
            id: "pdf",
            path: "pdf/",
            title: "Zdru\u017Eevanje PDF-jev",
            name: "PDF",
            subtitle: "Zdru\u017Eevanje",
            group: "files",
            caption: "Zdru\u017Eevanje strani",
            rival: "image-resizer",
            pitch: "Sestavi en PDF iz ve\u010D dokumentov.",
            description: "Zdru\u017Eite dokumente, uredite vrstni red strani, jih zavrtite ali izbri\u0161ite in prenesite nov PDF."
          },
          {
            id: "xml",
            path: "xml/",
            title: "Formatiranje XML",
            name: "XML",
            subtitle: "Formatiranje",
            group: "code",
            caption: "Urejanje oznak",
            rival: "json",
            pitch: "Uredi oznake in zamike z enim klikom.",
            description: "Oblikujte XML z ohranjenimi oznakami, komentarji in me\u0161ano vsebino."
          },
          {
            id: "jwt-generator",
            path: "jwt-generator/",
            title: "Generator JWT",
            name: "JWT+",
            subtitle: "Generator",
            group: "generate",
            caption: "Generator \u017Eetona",
            rival: "jwt",
            pitch: "Ustvari in podpi\u0161i svoj testni \u017Eeton.",
            description: "Ustvarite \u017Eeton z zahtevki in podpisom HMAC prek Web Crypto."
          },
          {
            id: "image-resizer",
            path: "image-resizer/",
            title: "Sprememba velikosti slik",
            name: "Slike",
            subtitle: "Sprememba velikosti",
            group: "files",
            caption: "Prilagodi velikost",
            rival: "qif",
            pitch: "Pomanj\u0161aj celo galerijo naenkrat.",
            description: "Prilagodite ve\u010D slik JPEG, PNG ali WebP ter jih prenesite posamezno ali kot ZIP."
          }
        ];
        tools3.overview = {
          id: "overview",
          path: "",
          title: "Delavnica",
          description: "Zasebna spletna orodja za testne podatke, PDF, pregled in ustvarjanje JWT, oblikovanje JSON in XML, Sparkasse CSV ter velikost slik."
        };
        const pageTitles = {
          overview: "EM\u0160O, JSON, XML, JWT, CSV, PDF in slike \u2014 Delavnica",
          emso: "EM\u0160O generator za testne podatke \u2014 Delavnica",
          vat: "Generator slovenskih dav\u010Dnih \u0161tevilk \u2014 Delavnica",
          jwt: "JWT: raz\u010Dlenitev, zahtevki in preverjanje podpisa \u2014 Delavnica",
          json: "Oblikovanje JSON brez izgube \u0161tevilskih zapisov \u2014 Delavnica",
          qif: "Pretvorba Sparkasse CSV v QIF \u2014 Delavnica",
          pdf: "Zdru\u017Eevanje, vrstni red in vrtenje strani PDF \u2014 Delavnica",
          xml: "Oblikovanje XML z ohranjeno vsebino \u2014 Delavnica",
          "jwt-generator": "Generator podpisanih JWT s HMAC \u2014 Delavnica",
          "image-resizer": "Sprememba velikosti slik in prenos ZIP \u2014 Delavnica"
        };
        [tools3.overview].concat(tools3).forEach(function(page) {
          page.pageTitle = pageTitles[page.id];
        });
        if (typeof module === "object" && module.exports) {
          module.exports = tools3;
        }
        root2.ToolboxTools = tools3;
      })(typeof globalThis !== "undefined" ? globalThis : exports);
    }
  });

  // src/ui/shared.mjs
  var core = window.ToolboxCore;
  var fileOutput = window.DelavnicaFileOutput;
  var toastTimer = 0;
  function byId(id) {
    return document.getElementById(id);
  }
  function localizedError(error) {
    if (error?.localized) return error.message;
    const operationErrors = {
      INVALID_ARGUMENT: "Parametri niso veljavni. Preverite obvezna polja, dovoljene mo\u017Enosti in obsege v navodilih za agente.",
      FILE_NOT_FOUND: "Izbrana datoteka ni ve\u010D na voljo v tej delovni povr\u0161ini. Izberite jo znova.",
      ARTIFACT_NOT_FOUND: "Pripravljena datoteka ni ve\u010D na voljo. Znova ustvarite rezultat.",
      LIMIT_EXCEEDED: "Prese\u017Eena je omejitev velikosti datotek ali rezultatov. Po\u010Distite delovno povr\u0161ino ali uporabite manj\u0161e datoteke.",
      INVALID_PDF: "PDF-ja ni bilo mogo\u010De sestaviti. Preverite datoteke, \u0161tevilke strani in za\u0161\u010Dito z geslom.",
      CANCELLED: "Opravilo je preklicano."
    };
    if (operationErrors[error?.code]) return operationErrors[error.code];
    const message = error && error.message ? error.message : String(error);
    const exact = {
      "There is nothing to copy.": "Ni vsebine za kopiranje.",
      "Clipboard access was denied.": "Dostop do odlo\u017Ei\u0161\u010Da je bil zavrnjen.",
      "A JWT must contain three dot-separated segments.": "JWT mora vsebovati tri dele, lo\u010Dene s pikami.",
      "The JWT header must be a JSON object.": "Glava JWT mora biti objekt JSON.",
      "The JWT payload must be a JSON object.": "Vsebina JWT mora biti objekt JSON.",
      "The JWT header is missing a string alg value.": "V glavi JWT manjka besedilna vrednost alg.",
      "Unencoded JWS payloads are not valid JWTs.": "Nekodirane vsebine JWS niso veljavni JWT.",
      "The JWT crit header must be an array of strings.": "Polje crit v glavi JWT mora biti polje besedilnih vrednosti.",
      "An unsecured JWT must have an empty signature segment.": "Nepodpisan JWT mora imeti prazen del za podpis.",
      "A signed JWT must include a signature segment.": "Podpisan JWT mora vsebovati del s podpisom.",
      "Unsigned JWTs are never treated as signature-valid.": "Nepodpisani JWT se nikoli ne \u0161teje kot veljavno podpisan.",
      "Critical JOSE header extensions are not supported by this verifier.": "Ta preverjevalnik ne podpira kriti\u010Dnih raz\u0161iritev glave JOSE.",
      "Web Crypto is unavailable in this browser context.": "Web Crypto v tem okolju brskalnika ni na voljo.",
      "A non-empty HMAC secret is required.": "Vnesite neprazno skrivnost HMAC.",
      "Expected an SPKI PEM key with BEGIN PUBLIC KEY markers.": "Pri\u010Dakovan je javni klju\u010D SPKI PEM z oznakama BEGIN PUBLIC KEY.",
      "Invalid base64url encoding.": "Neveljavno kodiranje base64url.",
      "The CSV ends inside a quoted field.": "Datoteka CSV se kon\u010Da znotraj polja v narekovajih.",
      "Sparkasse header 'Datum knji\u017Eenja' was not found.": "Glava Sparkasse \xBBDatum knji\u017Eenja\xAB ni bila najdena.",
      "The QIF type cannot contain a line break.": "Vrsta QIF ne sme vsebovati preloma vrstice."
    };
    if (exact[message]) {
      return exact[message];
    }
    if (message.startsWith("Invalid JWT header:")) {
      return "Neveljavna glava JWT:" + message.slice("Invalid JWT header:".length);
    }
    if (message.startsWith("Invalid JWT payload:")) {
      return "Neveljavna vsebina JWT:" + message.slice("Invalid JWT payload:".length);
    }
    if (message.startsWith("Unsupported JWT algorithm:")) {
      return message.replace("Unsupported JWT algorithm:", "Nepodprt algoritem JWT:");
    }
    if (message.startsWith("Unsupported date token:")) {
      return message.replace("Unsupported date token:", "Nepodprt zapis datuma:");
    }
    if (message.startsWith("Unsupported text encoding:")) {
      return message.replace("Unsupported text encoding:", "Nepodprto kodiranje besedila:");
    }
    if (message.startsWith("Unsupported QIF encoding:")) {
      return message.replace("Unsupported QIF encoding:", "Nepodprto kodiranje QIF:");
    }
    if (/^Line \d+: can't parse date/.test(message)) {
      return message.replace(/^Line (\d+): can't parse date/, "Vrstica $1: datuma ni mogo\u010De raz\u010Dleniti");
    }
    if (/^Line \d+: no amount/.test(message)) {
      return message.replace(/^Line (\d+): no amount/, "Vrstica $1: manjka znesek");
    }
    if (message.includes("cannot be encoded as Windows-1250")) {
      return message.replace("cannot be encoded as Windows-1250", "ni mogo\u010De kodirati kot Windows-1250");
    }
    if (error instanceof SyntaxError) {
      return "JSON ni veljaven: " + message;
    }
    return message;
  }
  function setStatus(element, message, isError) {
    element.textContent = message;
    element.classList.toggle("is-error", Boolean(isError));
  }
  function setValidationState(element, text, state) {
    element.textContent = text;
    element.className = "state " + (state || "neutral");
  }
  function showToast(message) {
    const toast = byId("toast");
    window.clearTimeout(toastTimer);
    const revision = String((Number(toast.dataset.toastRevision) || 0) + 1);
    toast.dataset.toastRevision = revision;
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(function() {
      if (toast.dataset.toastRevision === revision) {
        toast.hidden = true;
      }
    }, 1900);
  }
  function getElementText(element) {
    return "value" in element ? element.value : element.textContent;
  }
  async function copyText(value) {
    if (!value) {
      throw new Error("There is nothing to copy.");
    }
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const fallback = document.createElement("textarea");
    fallback.value = value;
    fallback.setAttribute("readonly", "");
    fallback.style.position = "fixed";
    fallback.style.opacity = "0";
    document.body.appendChild(fallback);
    fallback.select();
    const copied = document.execCommand("copy");
    fallback.remove();
    if (!copied) {
      throw new Error("Clipboard access was denied.");
    }
  }
  function initCopyButtons() {
    document.addEventListener("click", async function(event) {
      const button = event.target.closest("[data-copy-target]");
      if (!button) {
        return;
      }
      const target = byId(button.dataset.copyTarget);
      if (!target) {
        return;
      }
      try {
        await copyText(getElementText(target));
        showToast("KOPIRANO V ODLO\u017DI\u0160\u010CE");
      } catch (error) {
        showToast(localizedError(error).toUpperCase());
      }
    });
  }
  function utcToday() {
    const now = /* @__PURE__ */ new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }
  function capAtMaximum(input, maximum, onCap) {
    function enforceMaximum() {
      if (Number(input.value) > maximum) {
        input.value = String(maximum);
        if (onCap) {
          onCap(maximum);
        }
      }
    }
    input.addEventListener("input", enforceMaximum);
    input.addEventListener("change", enforceMaximum);
  }

  // src/operations/catalog.mjs
  var API_VERSION = "1.1.0";
  var LIMITS = Object.freeze({ textCharacters: 16 * 1024 * 1024, fileBytes: 64 * 1024 * 1024, sessionFileBytes: 128 * 1024 * 1024, artifactBytes: 128 * 1024 * 1024, chunkBytes: 65536, pages: 5e3 });
  var string = (maxLength = LIMITS.textCharacters) => ({ type: "string", maxLength });
  var boolean = (defaultValue) => ({ type: "boolean", default: defaultValue });
  var enumeration = (values, defaultValue = values[0]) => ({ type: "string", enum: values, default: defaultValue });
  var count = { type: "integer", minimum: 1, maximum: 5e3, default: 10 };
  var fileId = { ...string(80), minLength: 1 };
  var filename = { ...string(180), minLength: 1, pattern: '^[^<>:"/\\\\|?*\\u0000-\\u001f]+$' };
  var dateFormat = { ...string(32), minLength: 1, default: "%d.%m.%Y" };
  var schema = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
  var OPERATIONS = [
    {
      name: "generate_emso",
      tool: "emso",
      description: "Generate synthetic Slovenian EM\u0160O strings in the visible workspace. Checksums only; no population-register lookup or proof that an identifier is unassigned.",
      inputSchema: schema({ count, date: { ...string(10), default: "" }, gender: enumeration(["random", "male", "female"]), adultOnly: boolean(false) }),
      example: { count: 3, date: "1990-06-15", gender: "female" }
    },
    {
      name: "generate_si_tax_numbers",
      tool: "vat",
      description: "Generate synthetic eight-digit Slovenian tax-number strings with an optional SI prefix. Validates modulo-11 checksums, not registration or VAT status.",
      inputSchema: schema({ count, prefix: boolean(true) }),
      example: { count: 3, prefix: true }
    },
    {
      name: "format_json",
      tool: "json",
      description: "Format original JSON text in the visible workspace, preserving numeric spelling, duplicate keys and string escapes. Returns text; optional stable object-key sorting.",
      inputSchema: schema({ text: string(), indent: { enum: [2, 4, "tab"], default: 2 }, minify: boolean(false), sortKeys: boolean(false) }, ["text"]),
      example: { text: '{"n":9007199254740993,"n":-0}', indent: 2 }
    },
    {
      name: "inspect_jwt",
      tool: "jwt",
      description: "Decode a JWT, check its time claims and optionally verify its signature with a supplied HMAC secret or SPKI public key. Returns separate structure, claims and signature states. Supplied-key verification does not establish issuer trust.",
      inputSchema: schema({ token: string(), verifySignature: boolean(false), key: { ...string(), default: "" }, keyEncoding: enumeration(["text", "base64"]) }, ["token"]),
      example: { token: "eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZW1vIn0." }
    },
    {
      name: "convert_sparkasse_csv",
      tool: "qif",
      description: "Convert local Sparkasse CSV text or a selected CSV file ID into QIF. Exactly one source is required. Shows conversion warnings and returns a local artifact; never saves, shares or uploads automatically.",
      inputSchema: { ...schema({ text: string(), fileId, csvEncoding: enumeration(["auto", "utf-8", "windows-1250", "latin1"]), outputEncoding: enumeration(["utf-8", "windows-1250"]), qifType: enumeration(["Bank", "CCard", "Cash"]), inputDateFormat: dateFormat, outputDateFormat: dateFormat, appendCode: boolean(false), stopOnError: boolean(false), filename }), oneOf: [{ required: ["text"], not: { required: ["fileId"] } }, { required: ["fileId"], not: { required: ["text"] } }] },
      example: { text: "Datum knji\u017Eenja;Naziv prejemnika;V breme;V dobro;Namen\n10.09.2026;Izmi\u0161ljena trgovina;12,34;;Test\n" }
    },
    {
      name: "compose_pdf",
      tool: "pdf",
      description: "Compose a PDF from session-local IDs of already selected PDF files. Pages are one-based; quarterTurns is 0\u20133 clockwise relative to the original page. Replaces the visible page arrangement, preserving the source documents. Returns a local artifact without saving or sharing. Encrypted PDFs are unsupported; existing signatures are not preserved as valid.",
      inputSchema: schema({ pages: { type: "array", minItems: 1, maxItems: LIMITS.pages, items: schema({ fileId, page: { type: "integer", minimum: 1 }, quarterTurns: { type: "integer", minimum: 0, maximum: 3, default: 0 } }, ["fileId", "page"]) }, filename: { ...filename, default: "zdruzen-dokument.pdf" } }, ["pages"]),
      example: { pages: [{ fileId: "file-1", page: 2, quarterTurns: 1 }, { fileId: "file-1", page: 1 }] }
    },
    {
      name: "format_xml",
      tool: "xml",
      description: 'Validate and format original XML tokens. Preserves mixed-content subtrees and xml:space="preserve"; rejects DTD/entity declarations. Returns text without importing or inserting XML into the page.',
      inputSchema: schema({ text: string(), indent: { enum: [2, 4, "tab"], default: 2 } }, ["text"]),
      example: { text: '<root><item id="1"/></root>', indent: 2 }
    },
    {
      name: "generate_jwt",
      tool: "jwt-generator",
      description: "Sign a JWT locally using Web Crypto HMAC. Requires at least 32/48/64 decoded secret bytes for HS256/384/512. Guided timestamps use local YYYY-MM-DDTHH:mm[:ss] and convert to Unix seconds. Blank claims are omitted. Custom JSON must be an object without iss/sub/aud/iat/nbf/exp. Returns token, header and payload; keeps inputs only in memory.",
      inputSchema: schema({ algorithm: enumeration(["HS256", "HS384", "HS512"]), secret: string(), secretEncoding: enumeration(["text", "base64"]), issuer: { ...string(), default: "" }, subject: { ...string(), default: "" }, audience: { ...string(), default: "" }, issuedAt: { ...string(19), default: "" }, notBefore: { ...string(19), default: "" }, expiresAt: { ...string(19), default: "" }, customClaims: { ...string(), default: "{}" } }, ["secret"]),
      example: { secret: "example-only-32-byte-secret-12345", subject: "demo", customClaims: '{"role":"test"}' }
    },
    {
      name: "resize_images",
      tool: "image-resizer",
      description: "Resize up to 50 selected JPEG/PNG/WebP images sequentially with shared settings. Oriented decoding; 40 MP input, 16 MP output and 8192 pixels per output side. Lossy quality is 90%, JPEG background white. Outputs are still images without original metadata. Returns per-image success/error and local artifacts, plus a ZIP of successes when possible. Never downloads automatically.",
      inputSchema: schema({ fileIds: { type: "array", minItems: 1, maxItems: 50, items: fileId }, mode: enumeration(["fit", "percentage"]), maxWidth: { type: "integer", minimum: 1, maximum: 8192, default: 1920 }, maxHeight: { type: "integer", minimum: 1, maximum: 8192, default: 1080 }, enlarge: boolean(false), percentage: { type: "integer", minimum: 1, maximum: 400, default: 100 }, format: enumeration(["source", "image/jpeg", "image/png", "image/webp"]) }, ["fileIds"]),
      example: { fileIds: ["file-1"], mode: "fit", maxWidth: 1920, maxHeight: 1080, enlarge: false, format: "source" }
    },
    {
      name: "list_selected_files",
      description: "List metadata and session-local file IDs from native CSV/PDF/image selection. No file contents, local paths, remote fetching or file-picker access.",
      readOnly: true,
      inputSchema: schema({}),
      example: {}
    },
    {
      name: "read_artifact",
      description: "Read a generated local artifact as base64, at most 65536 raw bytes per call. Offset and length are raw byte counts. Does not expose selected input-file contents.",
      readOnly: true,
      inputSchema: schema({ id: fileId, offset: { type: "integer", minimum: 0, default: 0 }, length: { type: "integer", minimum: 1, maximum: LIMITS.chunkBytes, default: LIMITS.chunkBytes } }, ["id"]),
      example: { id: "artifact-1", offset: 0, length: 65536 }
    }
  ];

  // src/operations/validation.mjs
  function fail(code, message) {
    throw Object.assign(new Error(message), { code });
  }
  function failLocal(code, message) {
    throw Object.assign(new Error(message), { code, localized: true });
  }
  function validate(schema2, value, location = "input") {
    if (schema2.enum && !schema2.enum.includes(value)) fail("INVALID_ARGUMENT", location + ": unsupported value.");
    if (schema2.type === "object") {
      if (!value || typeof value !== "object" || Array.isArray(value)) fail("INVALID_ARGUMENT", location + ": expected an object.");
      for (const name of Object.keys(value)) if (!Object.hasOwn(schema2.properties, name)) fail("INVALID_ARGUMENT", location + ": unknown property " + name + ".");
      for (const name of schema2.required || []) if (!Object.hasOwn(value, name)) fail("INVALID_ARGUMENT", location + ": missing " + name + ".");
      const result = {};
      for (const [name, property] of Object.entries(schema2.properties)) {
        if (Object.hasOwn(value, name)) result[name] = validate(property, value[name], location + "." + name);
        else if (Object.hasOwn(property, "default")) result[name] = property.default;
      }
      return result;
    }
    if (schema2.type === "array") {
      if (!Array.isArray(value) || value.length < (schema2.minItems || 0) || value.length > (schema2.maxItems || Infinity)) fail("INVALID_ARGUMENT", location + ": invalid array length.");
      return value.map((item, index) => validate(schema2.items, item, location + "[" + index + "]"));
    }
    if (schema2.type === "integer" && (!Number.isSafeInteger(value) || value < (schema2.minimum ?? -Infinity) || value > (schema2.maximum ?? Infinity))) fail("INVALID_ARGUMENT", location + ": integer out of range.");
    if (schema2.type === "boolean" && typeof value !== "boolean") fail("INVALID_ARGUMENT", location + ": expected a boolean.");
    if (schema2.type === "string") {
      if (typeof value !== "string" || value.length < (schema2.minLength || 0) || value.length > (schema2.maxLength || Infinity)) fail("INVALID_ARGUMENT", location + ": invalid text length or type.");
      if (schema2.pattern && !new RegExp(schema2.pattern).test(value)) fail("INVALID_ARGUMENT", location + ": invalid text format.");
    }
    return value;
  }
  function validateOperation(definition, input, core2) {
    const args = validate(definition.inputSchema, input);
    if (definition.name === "generate_emso" && args.date) {
      const date = core2.parseIsoDate(args.date);
      const now = /* @__PURE__ */ new Date();
      const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      if (!/^\d{4}-\d{2}-\d{2}$/.test(args.date) || !date || date.getUTCFullYear() < 1900 || date > today || args.adultOnly) fail("INVALID_ARGUMENT", "Use a real date from 1900 through today; date and adultOnly cannot be combined.");
    }
    if (definition.name === "convert_sparkasse_csv") {
      if (Object.hasOwn(args, "text") === Object.hasOwn(args, "fileId")) fail("INVALID_ARGUMENT", "Supply exactly one of text or fileId.");
      for (const key of ["inputDateFormat", "outputDateFormat"]) {
        const format = args[key];
        if (/[^%]*%[^dmYy]|%$|[\r\n]/.test(format) || !format.includes("%d") || !format.includes("%m") || !/%[Yy]/.test(format)) fail("INVALID_ARGUMENT", "Date formats need day, month and year using %d, %m, %Y or %y.");
      }
    }
    if (definition.name === "inspect_jwt" && args.verifySignature && !args.key) fail("INVALID_ARGUMENT", "A key is required for signature verification.");
    if (args.filename && (/[. ]$/.test(args.filename) || args.filename.trim() !== args.filename)) fail("INVALID_ARGUMENT", "Filename cannot begin or end with whitespace, or end with a dot.");
    return args;
  }

  // src/processing/xml.mjs
  function xmlTokens(text) {
    const tokens = [];
    let offset = 0;
    while (offset < text.length) {
      const start = offset;
      let kind = "text";
      if (text[offset] !== "<") {
        offset = text.indexOf("<", offset);
        if (offset < 0) offset = text.length;
      } else {
        const endMarker = text.startsWith("<!--", offset) ? "-->" : text.startsWith("<![CDATA[", offset) ? "]]>" : text.startsWith("<?", offset) ? "?>" : null;
        if (endMarker) {
          kind = endMarker === "]]>" ? "cdata" : "markup";
          const end = text.indexOf(endMarker, offset + (endMarker === "-->" ? 4 : endMarker === "]]>" ? 9 : 2));
          if (end < 0) failLocal("INVALID_XML", "XML vsebuje nezaklju\u010Den komentar, CDATA ali navodilo.");
          offset = end + endMarker.length;
        } else {
          if (text.startsWith("<!", offset)) failLocal("INVALID_XML", "Deklaracije DTD in entitet niso dovoljene.");
          kind = text.startsWith("</", offset) ? "close" : "open";
          let quote = "";
          for (offset++; offset < text.length; offset++) {
            const c = text[offset];
            if (quote) {
              if (c === quote) quote = "";
            } else if (c === '"' || c === "'") quote = c;
            else if (c === ">") break;
          }
          if (offset === text.length) failLocal("INVALID_XML", "XML vsebuje nezaklju\u010Deno oznako.");
          offset++;
          if (kind === "open" && text[offset - 2] === "/") kind = "empty";
        }
      }
      tokens.push({ kind, start, end: offset });
    }
    return tokens;
  }
  function formatXml(text, { indent = 2 } = {}, Parser = globalThis.DOMParser) {
    if (typeof text !== "string" || text.length > LIMITS.textCharacters) failLocal("LIMIT_EXCEEDED", "XML lahko vsebuje najve\u010D 16 MiB znakov.");
    if (![2, 4, "tab"].includes(indent)) failLocal("INVALID_ARGUMENT", "Izberite 2 ali 4 presledke oziroma tabulator.");
    const bom = text.startsWith("\uFEFF") ? "\uFEFF" : "";
    if (bom) text = text.slice(1);
    const tokens = xmlTokens(text);
    if (!Parser) failLocal("PROCESSING_FAILED", "Raz\u010Dlenjevalnik XML v tem brskalniku ni na voljo.");
    const parser = new Parser();
    let doc = parser.parseFromString(text, "application/xml");
    const hasError = (value) => !value.documentElement || ["http://www.mozilla.org/newlayout/xml/parsererror.xml", "http://www.w3.org/1999/xhtml"].some((namespace) => value.getElementsByTagNameNS(namespace, "parsererror").length);
    if (hasError(doc)) {
      const probe = tokens.map((token) => {
        const raw = text.slice(token.start, token.end);
        return ["open", "empty", "close"].includes(token.kind) ? raw.replace(/^(<\/?)([^\s/>]+)/, (all, prefix, name) => name.split(":").at(-1) === "parsererror" ? prefix + name.replace(/parsererror$/, "delavnica-xml-validation") : all) : raw;
      }).join("");
      if (probe !== text) doc = parser.parseFromString(probe, "application/xml");
    }
    if (hasError(doc)) {
      failLocal("INVALID_XML", "XML ni veljaven. Preverite oznake, atribute in imenske prostore.");
    }
    const elements = doc.getElementsByTagName("*");
    let elementIndex = 0;
    const root2 = { children: [], start: 0, end: text.length, preserve: false };
    const stack = [root2];
    for (const token of tokens) {
      const parent = stack.at(-1);
      if (token.kind === "close") {
        const node = stack.pop();
        node.close = token.start;
        node.end = token.end;
      } else {
        const node = { ...token };
        parent.children.push(node);
        if (token.kind === "open" || token.kind === "empty") {
          const space = elements[elementIndex++].getAttributeNS("http://www.w3.org/XML/1998/namespace", "space");
          node.preserve = space === "preserve" || space !== "default" && parent.preserve;
          node.children = [];
          parent.hasElements = true;
          if (token.kind === "open") {
            node.openEnd = token.end;
            stack.push(node);
          }
        } else if (token.kind === "cdata" || token.kind === "text" && /[^\x20\t\r\n]/.test(text.slice(token.start, token.end))) parent.mixed = true;
      }
    }
    const unit = indent === "tab" ? "	" : " ".repeat(indent);
    const output = [];
    let length = 0;
    const append = (value) => {
      length += value.length;
      if (length > LIMITS.textCharacters) failLocal("LIMIT_EXCEEDED", "Oblikovan XML presega omejitev 16 MiB znakov.");
      output.push(value);
    };
    const work = [{ node: root2, depth: -1 }];
    while (work.length) {
      const { node, depth, closing } = work.pop();
      if (closing) {
        append("\n" + unit.repeat(depth) + text.slice(node.close, node.end));
        continue;
      }
      if (node !== root2) append((output.length ? "\n" : "") + unit.repeat(depth));
      if (node !== root2 && (node.kind !== "open" || node.preserve || node.mixed || !node.hasElements)) {
        append(text.slice(node.start, node.end));
        continue;
      }
      if (node !== root2) {
        append(text.slice(node.start, node.openEnd));
        work.push({ node, depth, closing: true });
      }
      const children = node.children.filter((child) => child.kind !== "text" || /[^\x20\t\r\n]/.test(text.slice(child.start, child.end)));
      for (let i2 = children.length - 1; i2 >= 0; i2--) work.push({ node: children[i2], depth: depth + 1 });
    }
    return bom + output.join("");
  }

  // src/processing/jwt-generator.mjs
  var HMAC = Object.freeze({ HS256: { hash: "SHA-256", bytes: 32 }, HS384: { hash: "SHA-384", bytes: 48 }, HS512: { hash: "SHA-512", bytes: 64 } });
  var guided = { issuer: "iss", subject: "sub", audience: "aud", issuedAt: "iat", notBefore: "nbf", expiresAt: "exp" };
  function base64(bytes) {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }
  var base64url = (bytes) => base64(bytes).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  function decodeSecret(secret, encoding = "text") {
    if (typeof secret !== "string" || secret.length > LIMITS.textCharacters) failLocal("LIMIT_EXCEEDED", "Skrivnost presega omejitev besedila.");
    if (encoding === "text") return new TextEncoder().encode(secret);
    if (encoding !== "base64") failLocal("INVALID_ARGUMENT", "Neveljavno kodiranje skrivnosti.");
    const value = secret.trim();
    if (!/^(?:[A-Za-z0-9+/]*|[A-Za-z0-9_-]*)={0,2}$/.test(value)) failLocal("INVALID_ARGUMENT", "Skrivnost ni veljaven Base64/base64url.");
    const normalized = value.replaceAll("-", "+").replaceAll("_", "/");
    const raw = normalized.replace(/=+$/, "");
    if (raw.length % 4 === 1 || value.includes("=") && (value.length % 4 !== 0 || value.length - raw.length !== (4 - raw.length % 4) % 4)) failLocal("INVALID_ARGUMENT", "Skrivnost ni veljaven Base64/base64url.");
    const bytes = Uint8Array.from(atob(raw), (c) => c.charCodeAt(0));
    if (base64(bytes).replace(/=+$/, "") !== raw) failLocal("INVALID_ARGUMENT", "Skrivnost ni veljaven Base64/base64url.");
    return bytes;
  }
  function localDateTime(date = /* @__PURE__ */ new Date()) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${String(date.getFullYear()).padStart(4, "0")}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  }
  function unixSeconds(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(value)) failLocal("INVALID_ARGUMENT", "Vnesite veljaven lokalni datum in \u010Das.");
    const date = new Date(value);
    if (!Number.isFinite(date.getTime()) || localDateTime(date) !== (value.length === 16 ? value + ":00" : value) || date.getFullYear() < 1) failLocal("INVALID_ARGUMENT", "Vnesite veljaven lokalni datum in \u010Das.");
    return Math.floor(date.getTime() / 1e3);
  }
  function randomSecret(algorithm = "HS256", crypto = globalThis.crypto) {
    if (!HMAC[algorithm]) failLocal("INVALID_ARGUMENT", "Izberite HS256, HS384 ali HS512.");
    if (!crypto?.getRandomValues) failLocal("PROCESSING_FAILED", "Varni generator naklju\u010Dnih vrednosti ni na voljo.");
    return base64(crypto.getRandomValues(new Uint8Array(HMAC[algorithm].bytes)));
  }
  async function generateJwt(args, check = () => {
  }, crypto = globalThis.crypto) {
    check();
    const algorithm = args.algorithm ?? "HS256";
    if (!HMAC[algorithm]) failLocal("INVALID_ARGUMENT", "Izberite HS256, HS384 ali HS512.");
    if (!crypto?.subtle) failLocal("PROCESSING_FAILED", "Web Crypto v tem okolju brskalnika ni na voljo.");
    const secret = decodeSecret(args.secret, args.secretEncoding ?? "text");
    try {
      if (secret.length < HMAC[algorithm].bytes) failLocal("INVALID_ARGUMENT", `${algorithm} zahteva skrivnost z najmanj ${HMAC[algorithm].bytes} bajti.`);
      const custom = args.customClaims ?? "{}";
      if (typeof custom !== "string" || custom.length > LIMITS.textCharacters) failLocal("LIMIT_EXCEEDED", "Zahtevki presegajo omejitev besedila.");
      let payload;
      try {
        payload = JSON.parse(custom);
      } catch {
        failLocal("INVALID_JSON", "Dodatni zahtevki morajo biti veljaven objekt JSON.");
      }
      if (!payload || Array.isArray(payload) || typeof payload !== "object") failLocal("INVALID_ARGUMENT", "Dodatni zahtevki morajo biti objekt JSON.");
      for (const [field, claim] of Object.entries(guided)) {
        if (Object.hasOwn(payload, claim)) failLocal("INVALID_ARGUMENT", `Zahtevek ${claim} vnesite v namensko polje, ne v dodatne zahtevke.`);
        const value = args[field];
        if (value !== void 0 && value !== "") payload[claim] = ["iat", "nbf", "exp"].includes(claim) ? unixSeconds(value) : value;
      }
      const header = { alg: algorithm, typ: "JWT" };
      const encoder = new TextEncoder();
      const unsigned = [header, payload].map((value) => base64url(encoder.encode(JSON.stringify(value)))).join(".");
      if (unsigned.length > LIMITS.textCharacters) failLocal("LIMIT_EXCEEDED", "\u017Deton presega omejitev besedila.");
      const key = await crypto.subtle.importKey("raw", secret, { name: "HMAC", hash: HMAC[algorithm].hash }, false, ["sign"]);
      check();
      const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(unsigned));
      check();
      return { token: unsigned + "." + base64url(new Uint8Array(signature)), header, payload };
    } finally {
      secret.fill(0);
    }
  }

  // node_modules/fflate/esm/browser.js
  var u8 = Uint8Array;
  var u16 = Uint16Array;
  var i32 = Int32Array;
  var fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
  ]);
  var fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
  ]);
  var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  var freb = function(eb, start) {
    var b = new u16(31);
    for (var i2 = 0; i2 < 31; ++i2) {
      b[i2] = start += 1 << eb[i2 - 1];
    }
    var r = new i32(b[30]);
    for (var i2 = 1; i2 < 30; ++i2) {
      for (var j = b[i2]; j < b[i2 + 1]; ++j) {
        r[j] = j - b[i2] << 5 | i2;
      }
    }
    return { b, r };
  };
  var _a = freb(fleb, 2);
  var fl = _a.b;
  var revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0);
  var fd = _b.b;
  var revfd = _b.r;
  var rev = new u16(32768);
  for (i = 0; i < 32768; ++i) {
    x = (i & 43690) >> 1 | (i & 21845) << 1;
    x = (x & 52428) >> 2 | (x & 13107) << 2;
    x = (x & 61680) >> 4 | (x & 3855) << 4;
    rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  }
  var x;
  var i;
  var flt = new u8(288);
  for (i = 0; i < 144; ++i)
    flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i)
    flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i)
    flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i)
    flt[i] = 8;
  var i;
  var fdt = new u8(32);
  for (i = 0; i < 32; ++i)
    fdt[i] = 5;
  var i;
  var slc = function(v, s, e) {
    if (s == null || s < 0)
      s = 0;
    if (e == null || e > v.length)
      e = v.length;
    return new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    // determined by compression function
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data"
    // determined by unknown compression method
  ];
  var err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace)
      Error.captureStackTrace(e, err);
    if (!nt)
      throw e;
    return e;
  };
  var et = /* @__PURE__ */ new u8(0);
  var crct = /* @__PURE__ */ (function() {
    var t = new Int32Array(256);
    for (var i2 = 0; i2 < 256; ++i2) {
      var c = i2, k = 9;
      while (--k)
        c = (c & 1 && -306674912) ^ c >>> 1;
      t[i2] = c;
    }
    return t;
  })();
  var crc = function() {
    var c = -1;
    return {
      p: function(d) {
        var cr = c;
        for (var i2 = 0; i2 < d.length; ++i2)
          cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
        c = cr;
      },
      d: function() {
        return ~c;
      }
    };
  };
  var mrg = function(a, b) {
    var o = {};
    for (var k in a)
      o[k] = a[k];
    for (var k in b)
      o[k] = b[k];
    return o;
  };
  var wbytes = function(d, b, v) {
    for (; v; ++b)
      d[b] = v, v >>>= 8;
  };
  var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
  var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
  var tds = 0;
  try {
    td.decode(et, { stream: true });
    tds = 1;
  } catch (e) {
  }
  function strToU8(str, latin1) {
    if (latin1) {
      var ar_1 = new u8(str.length);
      for (var i2 = 0; i2 < str.length; ++i2)
        ar_1[i2] = str.charCodeAt(i2);
      return ar_1;
    }
    if (te)
      return te.encode(str);
    var l = str.length;
    var ar = new u8(str.length + (str.length >> 1));
    var ai = 0;
    var w = function(v) {
      ar[ai++] = v;
    };
    for (var i2 = 0; i2 < l; ++i2) {
      if (ai + 5 > ar.length) {
        var n = new u8(ai + 8 + (l - i2 << 1));
        n.set(ar);
        ar = n;
      }
      var c = str.charCodeAt(i2);
      if (c < 128 || latin1)
        w(c);
      else if (c < 2048)
        w(192 | c >> 6), w(128 | c & 63);
      else if (c > 55295 && c < 57344)
        c = 65536 + (c & 1023 << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
      else
        w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
    }
    return slc(ar, 0, ai);
  }
  var exfl = function(ex) {
    var le = 0;
    if (ex) {
      for (var k in ex) {
        var l = ex[k].length;
        if (l > 65535)
          err(9);
        le += l + 4;
      }
    }
    return le;
  };
  var wzh = function(d, b, f, fn, u, c, ce, co) {
    var fl2 = fn.length, ex = f.extra, col = co && co.length;
    var exl = exfl(ex);
    wbytes(d, b, ce != null ? 33639248 : 67324752), b += 4;
    if (ce != null)
      d[b++] = 20, d[b++] = f.os;
    d[b] = 20, b += 2;
    d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
    d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
    var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
    if (y < 0 || y > 119)
      err(10);
    wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
    if (c != -1) {
      wbytes(d, b, f.crc);
      wbytes(d, b + 4, c < 0 ? -c - 2 : c);
      wbytes(d, b + 8, f.size);
    }
    wbytes(d, b + 12, fl2);
    wbytes(d, b + 14, exl), b += 16;
    if (ce != null) {
      wbytes(d, b, col);
      wbytes(d, b + 6, f.attrs);
      wbytes(d, b + 10, ce), b += 14;
    }
    d.set(fn, b);
    b += fl2;
    if (exl) {
      for (var k in ex) {
        var exf = ex[k], l = exf.length;
        wbytes(d, b, +k);
        wbytes(d, b + 2, l);
        d.set(exf, b + 4), b += 4 + l;
      }
    }
    if (col)
      d.set(co, b), b += col;
    return b;
  };
  var wzf = function(o, b, c, d, e) {
    wbytes(o, b, 101010256);
    wbytes(o, b + 8, c);
    wbytes(o, b + 10, c);
    wbytes(o, b + 12, d);
    wbytes(o, b + 16, e);
  };
  var ZipPassThrough = /* @__PURE__ */ (function() {
    function ZipPassThrough2(filename2) {
      this.filename = filename2;
      this.c = crc();
      this.size = 0;
      this.compression = 0;
    }
    ZipPassThrough2.prototype.process = function(chunk, final) {
      this.ondata(null, chunk, final);
    };
    ZipPassThrough2.prototype.push = function(chunk, final) {
      if (!this.ondata)
        err(5);
      this.c.p(chunk);
      this.size += chunk.length;
      if (final)
        this.crc = this.c.d();
      this.process(chunk, final || false);
    };
    return ZipPassThrough2;
  })();
  var Zip = /* @__PURE__ */ (function() {
    function Zip2(cb) {
      this.ondata = cb;
      this.u = [];
      this.d = 1;
    }
    Zip2.prototype.add = function(file) {
      var _this = this;
      if (!this.ondata)
        err(5);
      if (this.d & 2)
        this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, false);
      else {
        var f = strToU8(file.filename), fl_1 = f.length;
        var com = file.comment, o = com && strToU8(com);
        var u = fl_1 != file.filename.length || o && com.length != o.length;
        var hl_1 = fl_1 + exfl(file.extra) + 30;
        if (fl_1 > 65535)
          this.ondata(err(11, 0, 1), null, false);
        var header = new u8(hl_1);
        wzh(header, 0, file, f, u, -1);
        var chks_1 = [header];
        var pAll_1 = function() {
          for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
            var chk = chks_2[_i];
            _this.ondata(null, chk, false);
          }
          chks_1 = [];
        };
        var tr_1 = this.d;
        this.d = 0;
        var ind_1 = this.u.length;
        var uf_1 = mrg(file, {
          f,
          u,
          o,
          t: function() {
            if (file.terminate)
              file.terminate();
          },
          r: function() {
            pAll_1();
            if (tr_1) {
              var nxt = _this.u[ind_1 + 1];
              if (nxt)
                nxt.r();
              else
                _this.d = 1;
            }
            tr_1 = 1;
          }
        });
        var cl_1 = 0;
        file.ondata = function(err2, dat, final) {
          if (err2) {
            _this.ondata(err2, dat, final);
            _this.terminate();
          } else {
            cl_1 += dat.length;
            chks_1.push(dat);
            if (final) {
              var dd = new u8(16);
              wbytes(dd, 0, 134695760);
              wbytes(dd, 4, file.crc);
              wbytes(dd, 8, cl_1);
              wbytes(dd, 12, file.size);
              chks_1.push(dd);
              uf_1.c = cl_1, uf_1.b = hl_1 + cl_1 + 16, uf_1.crc = file.crc, uf_1.size = file.size;
              if (tr_1)
                uf_1.r();
              tr_1 = 1;
            } else if (tr_1)
              pAll_1();
          }
        };
        this.u.push(uf_1);
      }
    };
    Zip2.prototype.end = function() {
      var _this = this;
      if (this.d & 2) {
        this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, true);
        return;
      }
      if (this.d)
        this.e();
      else
        this.u.push({
          r: function() {
            if (!(_this.d & 1))
              return;
            _this.u.splice(-1, 1);
            _this.e();
          },
          t: function() {
          }
        });
      this.d = 3;
    };
    Zip2.prototype.e = function() {
      var bt = 0, l = 0, tl = 0;
      for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
        var f = _a2[_i];
        tl += 46 + f.f.length + exfl(f.extra) + (f.o ? f.o.length : 0);
      }
      var out = new u8(tl + 22);
      for (var _b2 = 0, _c = this.u; _b2 < _c.length; _b2++) {
        var f = _c[_b2];
        wzh(out, bt, f, f.f, f.u, -f.c - 2, l, f.o);
        bt += 46 + f.f.length + exfl(f.extra) + (f.o ? f.o.length : 0), l += f.b;
      }
      wzf(out, bt, this.u.length, tl, l);
      this.ondata(null, out, true);
      this.d = 2;
    };
    Zip2.prototype.terminate = function() {
      for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
        var f = _a2[_i];
        f.t();
      }
      this.d = 2;
    };
    return Zip2;
  })();

  // src/processing/images.mjs
  var IMAGE_LIMITS = Object.freeze({ files: 50, decodedPixels: 4e7, outputPixels: 16e6, side: 8192 });
  var IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
  var yieldTask = () => new Promise((resolve) => setTimeout(resolve, 0));
  function decodedLimit(width, height) {
    if (!width || !height) failLocal("INVALID_IMAGE", "Slika nima veljavnih dimenzij.");
    if (width * height > IMAGE_LIMITS.decodedPixels) failLocal("LIMIT_EXCEEDED", "Slika presega 40 milijonov slikovnih pik.");
  }
  function imageHeader(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const tag = (offset, value) => [...value].every((c, i2) => bytes[offset + i2] === c.charCodeAt(0));
    let width, height, mimeType;
    if (bytes.length >= 24 && bytes[0] === 137 && tag(1, "PNG\r\n\n") && tag(12, "IHDR")) {
      mimeType = "image/png";
      width = view.getUint32(16);
      height = view.getUint32(20);
    } else if (bytes.length >= 12 && tag(0, "RIFF") && tag(8, "WEBP")) {
      mimeType = "image/webp";
      for (let offset = 12; offset + 8 <= bytes.length; ) {
        const size = view.getUint32(offset + 4, true), p = offset + 8;
        if (p + size > bytes.length) break;
        if (tag(offset, "VP8X") && size >= 10) {
          width = 1 + bytes[p + 4] + (bytes[p + 5] << 8) + (bytes[p + 6] << 16);
          height = 1 + bytes[p + 7] + (bytes[p + 8] << 8) + (bytes[p + 9] << 16);
          break;
        }
        if (tag(offset, "VP8 ") && size >= 10 && tag(p + 3, "\x9D*")) {
          width = view.getUint16(p + 6, true) & 16383;
          height = view.getUint16(p + 8, true) & 16383;
          break;
        }
        if (tag(offset, "VP8L") && size >= 5 && bytes[p] === 47) {
          const bits = view.getUint32(p + 1, true);
          width = (bits & 16383) + 1;
          height = (bits >>> 14 & 16383) + 1;
          break;
        }
        offset = p + size + size % 2;
      }
    } else if (bytes[0] === 255 && bytes[1] === 216) {
      mimeType = "image/jpeg";
      let offset = 2;
      while (offset + 3 < bytes.length) {
        if (bytes[offset++] !== 255) break;
        while (bytes[offset] === 255) offset++;
        const marker = bytes[offset++];
        if (marker === 217 || marker === 218) break;
        if (marker === 1 || marker >= 208 && marker <= 215) continue;
        if (offset + 2 > bytes.length) break;
        const size = view.getUint16(offset);
        if (size < 2 || offset + size > bytes.length) break;
        if ([192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207].includes(marker) && size >= 8) {
          height = view.getUint16(offset + 3);
          width = view.getUint16(offset + 5);
          break;
        }
        offset += size;
      }
    }
    if (!mimeType || !width || !height) failLocal("INVALID_IMAGE", "Datoteka ni veljavna slika JPEG, PNG ali WebP.");
    decodedLimit(width, height);
    return { width, height, mimeType };
  }
  function resizeDimensions(width, height, { mode = "fit", maxWidth = 1920, maxHeight = 1080, enlarge = false, percentage = 100 } = {}) {
    decodedLimit(width, height);
    let scale;
    if (mode === "fit") {
      if (![maxWidth, maxHeight].every((n) => Number.isInteger(n) && n >= 1 && n <= IMAGE_LIMITS.side)) failLocal("INVALID_ARGUMENT", "Najve\u010Dja \u0161irina in vi\u0161ina morata biti med 1 in 8192.");
      scale = Math.min(maxWidth / width, maxHeight / height, enlarge ? Infinity : 1);
    } else if (mode === "percentage") {
      if (!Number.isInteger(percentage) || percentage < 1 || percentage > 400) failLocal("INVALID_ARGUMENT", "Odstotek mora biti celo \u0161tevilo med 1 in 400.");
      scale = percentage / 100;
    } else failLocal("INVALID_ARGUMENT", "Izberite prilagoditev meram ali odstotek.");
    const result = { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
    if (result.width > IMAGE_LIMITS.side || result.height > IMAGE_LIMITS.side || result.width * result.height > IMAGE_LIMITS.outputPixels) failLocal("LIMIT_EXCEEDED", "Izhod presega 16 milijonov slikovnih pik ali 8192 pik na stranico. Zmanj\u0161ajte mere ali odstotek.");
    return result;
  }
  async function decodeImage(file, check = () => {
  }) {
    check();
    if (file.size > LIMITS.fileBytes) failLocal("LIMIT_EXCEEDED", "Datoteka presega omejitev 64 MiB.");
    const header = imageHeader(new Uint8Array(await file.arrayBuffer()));
    check();
    let bitmap;
    try {
      bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      check();
      failLocal("INVALID_IMAGE", "Slike ni mogo\u010De odpreti. Datoteka je po\u0161kodovana ali nepodprta.");
    }
    try {
      check();
      decodedLimit(bitmap.width, bitmap.height);
    } catch (error) {
      bitmap.close();
      throw error;
    }
    return { bitmap, width: bitmap.width, height: bitmap.height, mimeType: header.mimeType };
  }
  function canvasBlob(canvas, mimeType, quality = 0.9) {
    return new Promise((resolve, reject) => canvas.toBlob((blob) => {
      if (!blob) reject(Object.assign(new Error("Kodiranje slike ni uspelo."), { code: "INVALID_IMAGE" }));
      else if (blob.type !== mimeType) reject(Object.assign(new Error("Brskalnik ne podpira izbranega izhodnega formata: " + mimeType + "."), { code: "UNSUPPORTED_FORMAT" }));
      else resolve(blob);
    }, mimeType, quality));
  }
  async function encoderSupported(mimeType) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    try {
      await canvasBlob(canvas, mimeType);
      return true;
    } catch {
      return false;
    } finally {
      canvas.width = canvas.height = 0;
    }
  }
  async function imagePreview(file, check = () => {
  }) {
    const image = await decodeImage(file, check);
    const canvas = document.createElement("canvas");
    try {
      const scale = Math.min(256 / image.width, 256 / image.height, 1);
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      canvas.getContext("2d").drawImage(image.bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await canvasBlob(canvas, "image/png");
      check();
      return { blob, width: image.width, height: image.height, mimeType: image.mimeType };
    } finally {
      image.bitmap.close();
      canvas.width = canvas.height = 0;
    }
  }
  function outputFilename(name, mimeType, used) {
    const extension = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[mimeType];
    let stem = name.replace(/\.[^.]*$/, "").replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").replace(/[. ]+$/, "").trim().slice(0, 120) || "slika";
    if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(stem)) stem = "_" + stem;
    let result = `${stem}.${extension}`, suffix = 1;
    while (used.has(result.normalize("NFC").toLowerCase())) result = `${stem} (${++suffix}).${extension}`;
    used.add(result.normalize("NFC").toLowerCase());
    return result;
  }
  async function resizeImage(file, args, check = () => {
  }) {
    const image = await decodeImage(file, check);
    const canvas = document.createElement("canvas");
    try {
      const dimensions = resizeDimensions(image.width, image.height, args);
      const mimeType = args.format === "source" || !args.format ? image.mimeType : args.format;
      if (!IMAGE_TYPES.includes(mimeType) || !await encoderSupported(mimeType)) failLocal("UNSUPPORTED_FORMAT", "Brskalnik ne podpira izbranega izhodnega formata: " + mimeType + ".");
      check();
      canvas.width = dimensions.width;
      canvas.height = dimensions.height;
      const context = canvas.getContext("2d");
      if (!context) failLocal("PROCESSING_FAILED", "Risanje na platno v tem brskalniku ni na voljo.");
      if (mimeType === "image/jpeg") {
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
      context.drawImage(image.bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await canvasBlob(canvas, mimeType);
      check();
      if (blob.size > LIMITS.fileBytes) failLocal("LIMIT_EXCEEDED", "Izhodna slika presega omejitev 64 MiB.");
      return { blob, ...dimensions, sourceWidth: image.width, sourceHeight: image.height, mimeType };
    } finally {
      image.bitmap.close();
      canvas.width = canvas.height = 0;
    }
  }
  async function imageZip(entries, check = () => {
  }) {
    const chunks = [];
    let size = 0;
    const zip = new Zip((error, data) => {
      if (error) throw error;
      size += data.length;
      if (size > LIMITS.artifactBytes) failLocal("LIMIT_EXCEEDED", "ZIP presega omejitev 128 MiB.");
      chunks.push(data);
    });
    try {
      for (const file of entries) {
        check();
        const entry = new ZipPassThrough(file.name);
        zip.add(entry);
        for (let offset = 0; offset < file.size; offset += 1024 * 1024) {
          const bytes = new Uint8Array(await file.slice(offset, offset + 1024 * 1024).arrayBuffer());
          check();
          entry.push(bytes, offset + bytes.length === file.size);
          await yieldTask();
          check();
        }
        if (!file.size) entry.push(new Uint8Array(), true);
      }
      zip.end();
      check();
      return new File(chunks, "pomanjsane-slike.zip", { type: "application/zip" });
    } catch (error) {
      zip.terminate();
      throw error;
    }
  }
  async function resizeImages(args, { files: files2, artifacts: artifacts2, check = () => {
  }, progress = () => {
  }, resize = resizeImage, zip = imageZip }) {
    if (!args.fileIds.length || args.fileIds.length > IMAGE_LIMITS.files) failLocal("LIMIT_EXCEEDED", "Izberite od 1 do 50 slik.");
    const results = [], successful = [], used = /* @__PURE__ */ new Set(), warnings = [];
    for (const fileId2 of args.fileIds) {
      check();
      progress({ fileId: fileId2, state: "processing" });
      let result;
      try {
        const record = files2.get(fileId2, "image-resizer");
        const resized = await resize(record.file, args, check);
        check();
        const file = new File([resized.blob], outputFilename(record.file.name, resized.mimeType, used), { type: resized.mimeType });
        const { blob, ...dimensions } = resized;
        const artifact = artifacts2.add(file, "image-resizer", dimensions);
        successful.push(file);
        result = { fileId: fileId2, success: true, ...dimensions, artifact };
      } catch (error) {
        check();
        result = { fileId: fileId2, success: false, error: { code: error.code || "INVALID_IMAGE", message: error.message, localized: !!error.localized } };
      }
      results.push(result);
      progress({ fileId: fileId2, state: result.success ? "complete" : "error", result });
      await yieldTask();
      check();
    }
    let zipArtifact = null;
    if (successful.length) {
      try {
        const file = await zip(successful, check);
        check();
        zipArtifact = artifacts2.add(file, "image-resizer");
      } catch (error) {
        check();
        warnings.push("ZIP ni bil ustvarjen: " + error.message + " Posamezni prenosi so \u0161e vedno na voljo.");
      }
    }
    return { images: results, count: successful.length, zipArtifact, warnings };
  }

  // src/operations/adapter.mjs
  function createAdapter({ core: core2, files: files2, artifacts: artifacts2, pdf, navigate: navigate2 = () => {
  }, appVersion, onInvalidate = () => {
  }, onResult }) {
    const definitions = new Map(OPERATIONS.map((operation) => [operation.name, operation]));
    const controllers = /* @__PURE__ */ new Map();
    const jobs = /* @__PURE__ */ new Map();
    const tails = /* @__PURE__ */ new Map();
    function invalidate(tool) {
      jobs.get(tool)?.abort();
      artifacts2.clear(tool);
      onInvalidate(tool);
      controllers.get(tool)?.invalidate?.();
    }
    async function process(name, args, check) {
      if (name === "format_xml") return { text: formatXml(args.text, args) };
      if (name === "generate_jwt") return generateJwt(args, check);
      if (name === "resize_images") return resizeImages(args, { files: files2, artifacts: artifacts2, check, progress: (update) => {
        check();
        controllers.get("image-resizer")?.fileProgress?.(update);
      } });
      if (name === "generate_emso") {
        const identifiers = core2.generateEmsos(args.count, { date: args.date ? core2.parseIsoDate(args.date) : null, gender: args.gender, adultOnly: args.adultOnly });
        if (!identifiers.every((value) => core2.validateEmso(value).valid)) fail("PROCESSING_FAILED", "Internal EM\u0160O checksum check failed.");
        return { identifiers, count: identifiers.length };
      }
      if (name === "generate_si_tax_numbers") {
        const identifiers = core2.generateSlovenianVats(args.count, { prefix: args.prefix });
        if (!identifiers.every((value) => core2.validateSlovenianVat(value).valid)) fail("PROCESSING_FAILED", "Internal tax-number checksum check failed.");
        return { identifiers, count: identifiers.length, checksumScope: "Slovenian eight-digit modulo 11 only; registration and VAT status unchecked." };
      }
      if (name === "format_json") return { text: core2.formatJson(args.text, { indent: args.indent === "tab" ? "	" : args.indent, minify: args.minify, sortKeys: args.sortKeys }) };
      if (name === "inspect_jwt") {
        const parsed = core2.parseJwt(args.token);
        const result = { structure: { valid: true, algorithm: parsed.algorithm, header: parsed.header, payload: parsed.payload }, claims: core2.analyzeJwtClaims(parsed.payload), signature: { state: "unchecked", valid: null } };
        if (args.verifySignature) {
          try {
            const verification = await core2.verifyJwtSignature(parsed.token, args.key, { keyEncoding: args.keyEncoding });
            check();
            result.signature = { state: verification.valid ? "valid" : "invalid", ...verification, trust: "supplied-key-only" };
          } catch (error) {
            check();
            result.signature = { state: "error", valid: false, message: error.message, trust: "supplied-key-only" };
          }
        }
        return result;
      }
      if (name === "convert_sparkasse_csv") {
        let text = args.text;
        let encoding = "text";
        let name2 = args.filename || "sparkasse.qif";
        if (args.fileId) {
          const record = files2.get(args.fileId, "qif");
          const bytes2 = new Uint8Array(await record.file.arrayBuffer());
          check();
          const decoded = core2.decodeTextBytes(bytes2, args.csvEncoding);
          text = decoded.text;
          encoding = decoded.encoding;
          if (!args.filename) name2 = record.file.name.replace(/\.[^.]+$/, "") + ".qif";
        }
        const converted = core2.convertSparkasseCsv(text, args);
        const bytes = core2.encodeTextBytes(converted.qif, args.outputEncoding);
        check();
        const file = new File([bytes], /\.qif$/i.test(name2) ? name2 : name2 + ".qif", { type: "application/x-qif" });
        return { qif: converted.qif, count: converted.transactionCount, warnings: converted.warnings, warningCount: converted.warningCount, inputEncoding: encoding, artifact: artifacts2.add(file, "qif", { transactionCount: converted.transactionCount }) };
      }
      if (name === "compose_pdf") {
        const composed = await pdf(args, check);
        check();
        return { pageCount: composed.pageCount, artifact: artifacts2.add(composed.file, "pdf", { pageCount: composed.pageCount }) };
      }
      if (name === "list_selected_files") return { files: files2.list() };
      if (name === "read_artifact") return artifacts2.read(args);
      fail("UNKNOWN_OPERATION", "Unknown operation.");
    }
    function envelope(operation, result, error) {
      return {
        success: !error,
        operation,
        apiVersion: API_VERSION,
        appVersion,
        result: error ? null : result,
        warnings: error ? [] : result?.warnings || [],
        error: error ? { code: error.code || "PROCESSING_FAILED", message: error.message || String(error) } : null
      };
    }
    function execute(name, input = {}, { signal, source = "agent" } = {}) {
      const definition = definitions.get(name);
      if (!definition) return Promise.resolve(envelope(name, null, { code: "UNKNOWN_OPERATION", message: "Unknown operation." }));
      const tool = definition.tool;
      let argumentsSnapshot;
      let argumentError;
      try {
        argumentsSnapshot = validateOperation(definition, input, core2);
      } catch (error) {
        argumentError = error;
      }
      const job = new AbortController();
      const abort = () => job.abort();
      if (tool) {
        invalidate(tool);
        jobs.set(tool, job);
      }
      if (signal?.aborted) job.abort();
      else signal?.addEventListener("abort", abort, { once: true });
      function check() {
        if (job.signal.aborted) fail("CANCELLED", "Operation cancelled or superseded.");
      }
      const run = async () => {
        let controller = controllers.get(tool);
        try {
          check();
          if (tool && source !== "manual") navigate2(tool);
          if (argumentError) throw argumentError;
          const args = argumentsSnapshot;
          await controller?.apply?.(args, source);
          check();
          controller?.progress?.(args);
          await Promise.resolve();
          check();
          const result = await process(name, args, check);
          check();
          controller = controllers.get(tool);
          controller?.render?.(result, args);
          return envelope(name, result, null);
        } catch (error) {
          controller = controllers.get(tool);
          if (tool) {
            artifacts2.clear(tool);
            onInvalidate(tool);
          }
          if (job.signal.aborted) error = { code: "CANCELLED", message: "Operation cancelled or superseded." };
          else {
            if (!error.code) error.code = { format_json: "INVALID_JSON", inspect_jwt: "INVALID_JWT", convert_sparkasse_csv: "INVALID_CSV", compose_pdf: "INVALID_PDF" }[name] || "PROCESSING_FAILED";
            controller?.error?.(error);
          }
          return envelope(name, null, error);
        } finally {
          signal?.removeEventListener("abort", abort);
          if (!tool || jobs.get(tool) === job) {
            controller?.settled?.(job.signal.aborted);
            jobs.delete(tool);
          }
        }
      };
      const promise = (tails.get(tool) || Promise.resolve()).then(run);
      if (tool && onResult) {
        void promise.then((reply) => {
          if (!job.signal.aborted) onResult(tool, reply.success, source);
        }).catch(() => {
        });
      }
      if (tool) {
        tails.set(tool, promise);
        void promise.finally(() => {
          if (tails.get(tool) === promise) tails.delete(tool);
        });
      }
      return promise;
    }
    return { execute, invalidate, whenIdle(tool) {
      return tails.get(tool) || Promise.resolve();
    }, register(tool, controller) {
      controllers.set(tool, controller);
    }, dispose() {
      for (const tool of jobs.keys()) invalidate(tool);
      files2.clear();
      artifacts2.clear();
    } };
  }

  // src/operations/session.mjs
  function createFileStore() {
    const records = /* @__PURE__ */ new Map();
    let sequence = 0;
    return {
      add(file, tool, extra = {}) {
        const existing = [...records.values()].find((record) => record.file === file && record.tool === tool);
        if (existing) return existing.id;
        if (!file || typeof file.arrayBuffer !== "function") fail("INVALID_ARGUMENT", "Select a browser file first.");
        if (file.size > LIMITS.fileBytes || [...records.values()].reduce((sum, record) => sum + record.file.size, 0) + file.size > LIMITS.sessionFileBytes) fail("LIMIT_EXCEEDED", "Selected files exceed the session size limit.");
        const id = "file-" + ++sequence;
        records.set(id, { id, file, tool, ...extra });
        return id;
      },
      get(id, tool) {
        const record = records.get(id);
        if (!record || tool && record.tool !== tool) fail("FILE_NOT_FOUND", "Selected file is unavailable in this workspace.");
        return record;
      },
      update(id, metadata) {
        Object.assign(this.get(id), metadata);
      },
      list() {
        return [...records.values()].map(({ file, ...metadata }) => ({ ...metadata, name: file.name, mimeType: file.type, size: file.size }));
      },
      release(id) {
        records.delete(id);
      },
      clear(tool) {
        for (const [id, record] of records) if (!tool || record.tool === tool) records.delete(id);
      }
    };
  }
  function createArtifactStore(urls = URL) {
    const records = /* @__PURE__ */ new Map();
    let sequence = 0;
    return {
      getFile(id) {
        const record = records.get(id);
        if (!record) fail("ARTIFACT_NOT_FOUND", "Artifact expired or does not exist.");
        return record.file;
      },
      add(file, tool, counts = {}) {
        const total = [...records.values()].reduce((sum, record) => sum + record.file.size, 0);
        if (total + file.size > LIMITS.artifactBytes) fail("LIMIT_EXCEEDED", "Generated artifacts exceed the session size limit.");
        const metadata = { id: "artifact-" + ++sequence, filename: file.name, mimeType: file.type, size: file.size, ...counts, downloadUrl: urls.createObjectURL(file) };
        records.set(metadata.id, { metadata, file, tool });
        return metadata;
      },
      async read({ id, offset, length }) {
        const record = records.get(id);
        if (!record) fail("ARTIFACT_NOT_FOUND", "Artifact expired or does not exist.");
        if (!Number.isSafeInteger(offset) || offset < 0 || offset > record.file.size || !Number.isInteger(length) || length < 1 || length > LIMITS.chunkBytes) fail("INVALID_ARGUMENT", "Artifact byte range is out of bounds.");
        const bytes = new Uint8Array(await record.file.slice(offset, offset + length).arrayBuffer());
        if (records.get(id) !== record) fail("ARTIFACT_NOT_FOUND", "Artifact was invalidated during reading.");
        let binary = "";
        for (const byte of bytes) binary += String.fromCharCode(byte);
        return { id, offset, bytesRead: bytes.length, nextOffset: offset + bytes.length, eof: offset + bytes.length === record.file.size, base64: btoa(binary) };
      },
      clear(tool) {
        for (const [id, record] of records) if (!tool || record.tool === tool) {
          urls.revokeObjectURL(record.metadata.downloadUrl);
          records.delete(id);
        }
      }
    };
  }

  // src/metadata.mjs
  var PUBLIC_ORIGIN = "https://delavnica.kocmut.com/";
  function structuredData(page) {
    return {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: page.id === "overview" ? "Delavnica" : page.title,
      url: PUBLIC_ORIGIN + page.path,
      description: page.description,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Modern browser with JavaScript; Web Crypto for JWT signature verification",
      inLanguage: "sl",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }
    };
  }

  // src/ui/router.mjs
  var import_tool_registry = __toESM(require_tool_registry(), 1);
  var TOOL_ROUTES = import_tool_registry.default.map(function(tool) {
    return tool.id;
  });
  var ROUTE_SEQUENCE = ["overview"].concat(TOOL_ROUTES);
  var ROUTES = new Set(ROUTE_SEQUENCE);
  var ROUTE_TITLES = Object.fromEntries(import_tool_registry.default.map(function(tool) {
    return [tool.id, tool.pageTitle];
  }));
  ROUTE_TITLES.overview = import_tool_registry.default.overview.pageTitle;
  var renderedRoute = "";
  var root = new URL(window.DelavnicaRoot);
  var fileMode = window.location.protocol === "file:";
  var pages = [import_tool_registry.default.overview, ...import_tool_registry.default];
  function currentRoute() {
    const hash = window.location.hash.slice(1).toLowerCase();
    if (ROUTES.has(hash)) return hash;
    const relative = window.location.pathname.slice(root.pathname.length).replace(/index\.html$/, "");
    return pages.find((page) => page.path === relative)?.id || "overview";
  }
  function routeUrl(route) {
    return fileMode ? new URL("index.html#" + route, root).href : new URL(pages.find((page) => page.id === route).path, root).href;
  }
  function navigate(route, { replace = false, resetScroll = true, swipe = false } = {}) {
    if (!ROUTES.has(route)) throw new Error("Unknown tool route.");
    const url = routeUrl(route);
    if (window.location.href !== url) window.history[replace ? "replaceState" : "pushState"](null, "", url);
    renderRoute({ swipe, resetScroll });
  }
  function initToolNavigation() {
    document.documentElement.style.setProperty("--tool-route-count", String(ROUTE_SEQUENCE.length));
    document.documentElement.style.setProperty("--tool-count", String(import_tool_registry.default.length));
    document.querySelectorAll("[data-route]").forEach((link) => {
      link.href = routeUrl(link.dataset.route);
    });
    document.querySelectorAll("img[src]").forEach((image) => {
      image.src = image.src;
    });
    document.querySelectorAll('link[rel="manifest"], link[rel="icon"], link[rel="apple-touch-icon"], a[href]:not([data-route]):not([href^="#"])').forEach((link) => {
      link.href = link.href;
    });
  }
  function centerActiveToolLink(swipe = false) {
    const activeLink = document.querySelector(".tool-nav-link[aria-current='page']");
    const sidebar = activeLink?.closest(".sidebar");
    if (!sidebar) return;
    const strip = activeLink.closest(".tool-strip");
    const rail = strip?.clientWidth ? strip : sidebar;
    const clipped = activeLink.offsetLeft < rail.scrollLeft - 1 || activeLink.offsetLeft + activeLink.offsetWidth > rail.scrollLeft + rail.clientWidth + 1;
    if (swipe === true && clipped && strip?.clientWidth) {
      const start = activeLink.offsetLeft - 1;
      const end = activeLink.offsetLeft + activeLink.offsetWidth + 1 - strip.clientWidth;
      const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches && document.documentElement.dataset.motion !== "paused";
      strip.scrollTo({ left: start < strip.scrollLeft ? start : end, behavior: animate ? "smooth" : "instant" });
    } else if (rail.scrollWidth > rail.clientWidth && (!strip?.clientWidth || clipped)) {
      const left = activeLink.offsetLeft - (rail.clientWidth - activeLink.offsetWidth) / 2;
      const step = strip?.clientWidth ? activeLink.offsetWidth + parseFloat(getComputedStyle(strip).columnGap) : 1;
      rail.scrollLeft = Math.round(left / step) * step;
    }
    if (sidebar.scrollHeight > sidebar.clientHeight) {
      sidebar.scrollTop = activeLink.offsetTop - (sidebar.clientHeight - activeLink.offsetHeight) / 2;
    }
  }
  function renderRoute({ swipe = false, resetScroll = false } = {}) {
    const route = currentRoute();
    const previous = renderedRoute;
    if (previous) window.dispatchEvent(new CustomEvent("delavnica:willnavigate", {
      detail: { route, previous, swipe }
    }));
    document.querySelectorAll("[data-panel]").forEach(function(panel) {
      panel.hidden = panel.dataset.panel !== route;
    });
    byId("mobile-info-hint").hidden = route !== "overview";
    document.querySelectorAll("[data-route]").forEach(function(link) {
      if (link.dataset.route === route) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    document.title = ROUTE_TITLES[route];
    if (route === "pdf") {
      window.DelavnicaPdfLoader.load();
    }
    if (resetScroll) {
      document.documentElement.classList.add("is-route-scroll-resetting");
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      requestAnimationFrame(() => document.documentElement.classList.remove("is-route-scroll-resetting"));
    }
    centerActiveToolLink(swipe);
    const changed = renderedRoute !== route;
    renderedRoute = route;
    const metadata = pages.find((page) => page.id === route);
    document.querySelector('meta[name="description"]').content = metadata.description;
    document.querySelector('link[rel="canonical"]').href = "https://delavnica.kocmut.com/" + metadata.path;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = metadata.description;
    document.querySelector('meta[property="og:url"]').content = "https://delavnica.kocmut.com/" + metadata.path;
    document.getElementById("app-structured-data").textContent = JSON.stringify(structuredData(metadata));
    if (changed) window.dispatchEvent(new CustomEvent("delavnica:routechange", { detail: { route, previous, swipe } }));
  }
  function initRouter() {
    function fromLocation() {
      const alias = window.location.hash.slice(1).toLowerCase();
      if (!fileMode && ROUTES.has(alias)) {
        navigate(alias, { replace: true, resetScroll: false });
      } else if (currentRoute() !== renderedRoute) renderRoute();
    }
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[data-route]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute("download") || link.target && link.target !== "_self") return;
      event.preventDefault();
      navigate(link.dataset.route);
    });
    window.addEventListener("popstate", fromLocation);
    window.addEventListener("hashchange", fromLocation);
    fromLocation();
    document.fonts.ready.then(centerActiveToolLink);
    const layout = new ResizeObserver(centerActiveToolLink);
    layout.observe(document.querySelector(".sidebar"));
    const strip = document.querySelector(".tool-strip");
    if (strip) layout.observe(strip);
  }

  // src/ui/services.mjs
  var files = createFileStore();
  var artifacts = createArtifactStore();
  function showArtifact(tool, metadata) {
    document.getElementById(tool + "-artifact")?.remove();
    if (!metadata) return;
    const link = document.createElement("a");
    link.id = tool + "-artifact";
    link.className = "text-link artifact-link";
    link.href = metadata.downloadUrl;
    link.download = metadata.filename;
    link.textContent = "PRENESI " + metadata.filename + " (" + metadata.size + " B)";
    document.getElementById(tool + "-status").after(link);
  }
  var api = createAdapter({
    core: window.ToolboxCore,
    files,
    artifacts,
    navigate,
    appVersion: "cc7dae12e5b3825716ebf3daf1cd052e817ac4caea3b844ea088a5459aaa920f",
    onInvalidate: (tool) => showArtifact(tool, null),
    onResult(tool, success, source) {
      window.dispatchEvent(new CustomEvent("delavnica:toolresult", { detail: { tool, success, manual: source === "manual" } }));
    },
    pdf: async (args, check) => {
      if (!await window.DelavnicaPdfLoader.load()) throw new Error("PDF engines could not be loaded.");
      check();
      return window.DelavnicaPdfWorkspace.compose(args, check);
    }
  });
  function initOperations() {
    window.DelavnicaSession = { files, artifacts, api, showArtifact, localizedError };
    api.register("pdf", { error(error) {
      const status = document.getElementById("pdf-status");
      status.textContent = localizedError(error);
      status.classList.add("is-error");
    } });
    window.DelavnicaAgent = Object.freeze({ apiVersion: API_VERSION, appVersion: "cc7dae12e5b3825716ebf3daf1cd052e817ac4caea3b844ea088a5459aaa920f", execute: (name, input, { signal } = {}) => api.execute(name, input, { signal }) });
    const lifetime = new AbortController();
    window.addEventListener("pagehide", (event) => {
      if (!event.persisted) {
        lifetime.abort();
        api.dispose();
        window.DelavnicaPdfWorkspace?.dispose();
      }
    });
    const modelContext = document.modelContext;
    if (typeof modelContext?.registerTool !== "function") return;
    void Promise.allSettled(OPERATIONS.map(async (operation) => {
      await modelContext.registerTool({
        name: operation.name,
        description: operation.description,
        inputSchema: operation.inputSchema,
        annotations: { readOnlyHint: !!operation.readOnly, consequentialHint: false, untrustedContentHint: true },
        execute: async (input, { signal } = {}) => JSON.stringify(await api.execute(operation.name, input, { signal }))
      }, { signal: lifetime.signal });
    }));
  }

  // src/ui/keyboard.mjs
  function initKeyboardShortcuts() {
    document.addEventListener("keydown", function(event) {
      if (!(event.ctrlKey || event.metaKey) || event.key !== "Enter") {
        return;
      }
      const route = currentRoute();
      const action = {
        emso: function() {
          byId("emso-form").requestSubmit();
        },
        vat: function() {
          byId("vat-form").requestSubmit();
        },
        jwt: function() {
          byId("jwt-parse").click();
        },
        json: function() {
          byId("json-format").click();
        },
        qif: function() {
          byId("qif-form").requestSubmit();
        },
        pdf: function() {
          byId("pdf-download").click();
        },
        xml: function() {
          byId("xml-format").click();
        },
        "jwt-generator": function() {
          byId("jwt-generator-form").requestSubmit();
        },
        "image-resizer": function() {
          byId("image-resizer-form").requestSubmit();
        }
      }[route];
      if (action) {
        event.preventDefault();
        action();
      }
    });
  }

  // src/ui/mobile/info-panel.mjs
  function initMobileInfoRail() {
    const hint = byId("mobile-info-hint");
    const rail = byId("mobile-info-rail");
    const closeButton = byId("mobile-info-close");
    const surface = byId("main-content");
    const masthead = document.querySelector(".masthead");
    const overviewPanel = document.querySelector('[data-panel="overview"]');
    if (!hint || !rail || !closeButton || !surface || !masthead || !overviewPanel) {
      return;
    }
    let isOpen = false;
    let gesture = null;
    let settleTimer = 0;
    let settleFrame = 0;
    function isMobileInfoViewport() {
      return window.innerWidth <= 640 && window.innerWidth <= window.innerHeight;
    }
    function syncInfoGeometry() {
      document.body.style.setProperty(
        "--mobile-nav-height",
        masthead.getBoundingClientRect().height + "px"
      );
    }
    function matchingTouch(touches, identifier) {
      return Array.from(touches).find(function(touch) {
        return touch.identifier === identifier;
      });
    }
    function setOpen(nextOpen, focusTarget, forceAnimation) {
      const resolvedOpen = Boolean(
        nextOpen && isMobileInfoViewport() && currentRoute() === "overview"
      );
      const shouldAnimate = isMobileInfoViewport() && currentRoute() === "overview" && Boolean(forceAnimation || resolvedOpen !== isOpen);
      window.clearTimeout(settleTimer);
      window.cancelAnimationFrame(settleFrame);
      gesture = null;
      if (shouldAnimate) {
        document.body.classList.add("is-mobile-info-settling");
      }
      isOpen = resolvedOpen;
      document.body.classList.toggle("is-mobile-info-open", isOpen);
      document.body.classList.remove("is-mobile-info-dragging");
      rail.setAttribute("aria-hidden", String(!isOpen));
      rail.inert = !isOpen;
      hint.setAttribute("aria-expanded", String(isOpen));
      if (shouldAnimate) {
        settleFrame = window.requestAnimationFrame(function() {
          rail.style.removeProperty("transform");
          overviewPanel.style.removeProperty("transform");
        });
        settleTimer = window.setTimeout(function() {
          document.body.classList.remove("is-mobile-info-settling");
        }, 260);
      } else {
        rail.style.removeProperty("transform");
        overviewPanel.style.removeProperty("transform");
        document.body.classList.remove("is-mobile-info-settling");
      }
      if (focusTarget) {
        (isOpen ? closeButton : hint).focus({ preventScroll: true });
      }
    }
    function resetGesture() {
      document.body.classList.remove("is-mobile-info-dragging");
      rail.style.removeProperty("transform");
      overviewPanel.style.removeProperty("transform");
      rail.setAttribute("aria-hidden", String(!isOpen));
      rail.inert = !isOpen;
      gesture = null;
    }
    function startGesture(event, fromRail) {
      if (!isMobileInfoViewport() || currentRoute() !== "overview" || event.target.closest(".feature-reel") && !isOpen || event.touches.length !== 1 || window.visualViewport?.scale > 1 || surface.classList.contains("is-swipe-settling")) {
        return;
      }
      const touch = event.touches[0];
      window.clearTimeout(settleTimer);
      window.cancelAnimationFrame(settleFrame);
      document.body.classList.remove("is-mobile-info-settling");
      if (fromRail || isOpen) {
        event.stopPropagation();
      }
      gesture = {
        identifier: touch.identifier,
        startX: touch.clientX,
        startY: touch.clientY,
        lastX: touch.clientX,
        lastTime: event.timeStamp,
        velocity: 0,
        dragging: false,
        startedOpen: isOpen,
        width: Math.max(1, rail.getBoundingClientRect().width || surface.clientWidth / ROUTE_SEQUENCE.length)
      };
    }
    function moveGesture(event) {
      if (!gesture) {
        return;
      }
      const touch = matchingTouch(event.touches, gesture.identifier);
      if (!touch) {
        return;
      }
      const horizontalDistance = touch.clientX - gesture.startX;
      const verticalDistance = touch.clientY - gesture.startY;
      if (!gesture.dragging) {
        if (Math.max(Math.abs(horizontalDistance), Math.abs(verticalDistance)) < 8) {
          return;
        }
        if (Math.abs(horizontalDistance) <= Math.abs(verticalDistance) * 1.08) {
          resetGesture();
          return;
        }
        if (!gesture.startedOpen && horizontalDistance < 0) {
          gesture = null;
          return;
        }
        gesture.dragging = true;
        document.body.classList.add("is-mobile-info-dragging");
        rail.setAttribute("aria-hidden", "false");
      }
      event.preventDefault();
      event.stopPropagation();
      const elapsed = Math.max(1, event.timeStamp - gesture.lastTime);
      gesture.velocity = (touch.clientX - gesture.lastX) / elapsed;
      gesture.lastX = touch.clientX;
      gesture.lastTime = event.timeStamp;
      const initial = gesture.startedOpen ? gesture.width : 0;
      const progress = Math.max(0, Math.min(gesture.width, initial + horizontalDistance));
      rail.style.transform = "translate3d(" + (progress - gesture.width) + "px, 0, 0)";
      overviewPanel.style.transform = "translate3d(" + progress + "px, 0, 0)";
    }
    function endGesture(event) {
      if (!gesture) {
        return;
      }
      const touch = matchingTouch(event.changedTouches, gesture.identifier);
      if (!touch) {
        return;
      }
      if (!gesture.dragging) {
        resetGesture();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const horizontalDistance = touch.clientX - gesture.startX;
      const threshold = Math.min(46, gesture.width * 0.5);
      const fastOpening = gesture.velocity > 0.35 && horizontalDistance > 18;
      const fastClosing = gesture.velocity < -0.35 && horizontalDistance < -18;
      const nextOpen = gesture.startedOpen ? !(horizontalDistance <= -threshold || fastClosing) : horizontalDistance >= threshold || fastOpening;
      gesture = null;
      setOpen(nextOpen, false, true);
    }
    hint.addEventListener("click", function() {
      setOpen(true, true);
    });
    closeButton.addEventListener("click", function() {
      setOpen(false, true);
    });
    rail.addEventListener("click", function(event) {
      if (event.target.closest("a")) {
        setOpen(false, false);
      }
    });
    [overviewPanel, hint].forEach(function(target) {
      target.addEventListener("touchstart", function(event) {
        startGesture(event, false);
      }, { passive: true });
    });
    rail.addEventListener("touchstart", function(event) {
      startGesture(event, true);
    }, { passive: true });
    [overviewPanel, rail, hint].forEach(function(target) {
      target.addEventListener("touchmove", moveGesture, { passive: false });
      target.addEventListener("touchend", endGesture, { passive: false });
      target.addEventListener("touchcancel", function() {
        if (gesture && gesture.dragging) {
          gesture = null;
          setOpen(isOpen, false, true);
        } else if (gesture) {
          resetGesture();
        }
      }, { passive: true });
    });
    document.addEventListener("keydown", function(event) {
      if (event.key === "Escape" && isOpen) {
        setOpen(false, true);
      }
    });
    window.addEventListener("delavnica:routechange", function() {
      if (currentRoute() !== "overview" && (isOpen || gesture || document.body.classList.contains("is-mobile-info-settling"))) {
        setOpen(false, false);
      }
    });
    window.addEventListener("resize", function() {
      syncInfoGeometry();
      if (!isMobileInfoViewport() && (isOpen || gesture)) {
        setOpen(false, false);
      }
    });
    window.addEventListener("pageshow", function(event) {
      if (event.persisted) {
        setOpen(false, false);
      }
    });
    const layoutObserver = new ResizeObserver(syncInfoGeometry);
    layoutObserver.observe(masthead);
    syncInfoGeometry();
    setOpen(false, false);
  }

  // src/ui/mobile/swipe.mjs
  var compact = matchMedia("(max-width: 860px), (orientation: landscape) and (max-height: 500px) and (pointer: coarse)");
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  var transform = (x2) => "translate3d(" + x2 + "px,0,0)";
  function initSwipeNavigation(playSwipe) {
    const surface = byId("main-content");
    const track = surface.querySelector(".swipe-track");
    const header = document.querySelector(".masthead");
    const shell = surface.closest(".app-shell");
    const panels = ROUTE_SEQUENCE.map((route) => surface.querySelector('[data-panel="' + route + '"]'));
    const laneWidth = () => parseFloat(getComputedStyle(shell).getPropertyValue("--landscape-lane")) || 0;
    let motion;
    let finger;
    function clear(panel, selected) {
      panel.hidden = panel.dataset.panel !== selected;
      panel.classList.remove("is-swipe-active", "is-swipe-target");
      for (const prop of ["transform", "top", "left", "width", "--export-y"]) panel.style.removeProperty(prop);
      panel.removeAttribute("aria-hidden");
      panel.inert = false;
    }
    function reset(selected = currentRoute()) {
      finger = null;
      if (!motion) return;
      motion.glide?.cancel();
      track.style.removeProperty("transform");
      surface.classList.remove("is-swiping", "is-swipe-settling");
      for (const panel of motion.visible) clear(panel, selected);
      motion = null;
    }
    function finish(m) {
      if (m !== motion) return;
      const next = ROUTE_SEQUENCE[m.goal];
      const commit = m.goal !== m.origin && currentRoute() === ROUTE_SEQUENCE[m.origin];
      const pending = finger;
      reset(commit ? next : currentRoute());
      if (commit) navigate(next, { swipe: true });
      finger = pending;
    }
    function begin() {
      const rect = shell.getBoundingClientRect();
      const lane = laneWidth();
      const origin = ROUTE_SEQUENCE.indexOf(currentRoute());
      const active2 = panels[origin];
      const top = header.getBoundingClientRect().bottom;
      const content = surface.getBoundingClientRect();
      active2.classList.add("is-swipe-active");
      if (active2.dataset.panel === "pdf") active2.style.setProperty("--export-y", content.top + "px");
      return {
        origin,
        goal: origin,
        visible: /* @__PURE__ */ new Set([active2]),
        x: 0,
        width: rect.width,
        lane,
        travel: rect.width - lane,
        left: content.left - rect.left,
        top,
        y: top - content.top
      };
    }
    function show(m, index) {
      const panel = panels[index];
      if (!panel || m.visible.has(panel)) return;
      const lane = index === 0 ? 0 : m.lane;
      panel.inert = true;
      panel.setAttribute("aria-hidden", "true");
      panel.classList.add("is-swipe-target");
      panel.style.left = lane - m.left + "px";
      panel.style.width = m.width - lane + "px";
      panel.style.top = m.y + "px";
      panel.style.transform = transform((index - m.origin) * m.travel);
      if (panel.dataset.panel === "pdf") panel.style.setProperty("--export-y", m.top + "px");
      panel.hidden = false;
      m.visible.add(panel);
    }
    function grab(f) {
      const m = motion ??= begin();
      if (m.glide) {
        m.x = track.getBoundingClientRect().left - surface.getBoundingClientRect().left;
        m.glide.cancel();
        m.glide = null;
      }
      f.start = m.x;
      f.dragging = true;
      surface.classList.remove("is-swipe-settling");
      surface.classList.add("is-swiping");
      window.dispatchEvent(new Event("delavnica:dragstart"));
    }
    function settle() {
      finger = null;
      const m = motion;
      if (!m || m.glide) return;
      const destination = (m.origin - m.goal) * m.travel;
      const distance = Math.abs(destination - m.x);
      if (distance < 0.5 || reduced.matches || document.documentElement.dataset.motion === "paused" || !track.animate) return finish(m);
      surface.classList.replace("is-swiping", "is-swipe-settling");
      const duration = Math.min(296, 132 + distance / m.travel * 185);
      const glide = m.glide = track.animate([
        { transform: transform(m.x) },
        { transform: transform(destination) }
      ], { id: "tool-glide", duration, easing: "cubic-bezier(.24,.56,.27,1)", fill: "both" });
      glide.onfinish = () => {
        if (m.glide === glide) finish(m);
      };
    }
    surface.addEventListener("touchstart", (event) => {
      if (event.touches.length !== 1) return settle();
      if (!compact.matches || window.visualViewport?.scale > 1 || event.target.closest("input,textarea,select,[contenteditable],pre,.code-block,.feature-reel")) return;
      const touch = event.touches[0];
      finger = {
        id: touch.identifier,
        x: touch.clientX,
        y: touch.clientY,
        lastX: touch.clientX,
        time: event.timeStamp
      };
    }, { passive: true });
    surface.addEventListener("touchmove", (event) => {
      const f = finger;
      if (!f) return;
      const point = event.touches[0];
      if (event.touches.length !== 1 || point.identifier !== f.id) return settle();
      const dx = point.clientX - f.x;
      if (!f.dragging) {
        const dy = point.clientY - f.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
        if (Math.abs(dx) <= Math.abs(dy) * 1.15 || !event.cancelable) {
          finger = null;
          return;
        }
        grab(f);
      }
      if (event.cancelable) event.preventDefault();
      const m = motion;
      const direction = dx < 0 ? 1 : -1;
      if (direction !== f.direction) {
        if (f.direction && !f.start && m.origin === m.goal) {
          const prior = panels[m.goal + f.direction];
          if (m.visible.delete(prior)) clear(prior, currentRoute());
        }
        f.direction = direction;
        f.next = m.goal + direction;
        show(m, f.next);
      }
      f.velocity = (point.clientX - f.lastX) / Math.max(1, event.timeStamp - f.time);
      f.lastX = point.clientX;
      f.time = event.timeStamp;
      const next = panels[f.next] ? f.next : m.goal;
      const limit = (m.origin - next) * m.travel;
      const beyond = (limit - f.start - dx) * direction;
      const resistance = panels[f.next] ? 0 : 0.16;
      m.x = beyond > 0 ? limit - direction * beyond * resistance : f.start + dx;
      track.style.transform = transform(m.x);
    }, { passive: false });
    surface.addEventListener("touchend", (event) => {
      const f = finger;
      if (!f?.dragging) {
        finger = null;
        return;
      }
      const touch = Array.from(event.changedTouches).find((point) => point.identifier === f.id);
      if (!touch) return;
      if (event.cancelable) event.preventDefault();
      const distance = (f.x - touch.clientX) * f.direction;
      const speed = event.timeStamp - f.time < 100 ? -f.direction * f.velocity : 0;
      const flick = distance > 28 && speed > 0.42;
      const pulledBack = speed < -0.5 && distance < motion.travel * 0.5;
      if (panels[f.next] && !pulledBack && (flick || distance >= Math.min(110, Math.max(58, motion.travel * 0.2)))) {
        motion.goal = f.next;
        playSwipe(event, ROUTE_SEQUENCE[f.next]);
      }
      settle();
    }, { passive: false });
    surface.addEventListener("touchcancel", settle, { passive: true });
    window.addEventListener("delavnica:willnavigate", (event) => reset(event.detail.route));
    function interrupt() {
      if (motion?.glide) finish(motion);
      else reset();
      finger = null;
    }
    window.addEventListener("resize", () => {
      if (motion && compact.matches && Math.abs(shell.getBoundingClientRect().width - motion.width) < 1 && laneWidth() === motion.lane) return;
      interrupt();
    });
    window.addEventListener("pagehide", interrupt);
    window.addEventListener("delavnica:motionchange", interrupt);
    document.addEventListener("visibilitychange", interrupt);
  }

  // src/ui/mobile/reel.mjs
  function initFeatureReel(reel, reduced2, playSwipe) {
    const slides = [...reel.children];
    const dots = [...document.querySelectorAll(".feature-dots button")];
    let index = 0;
    let pointer;
    let frame2;
    let suppress = false;
    function select(next, smooth = true) {
      cancelAnimationFrame(frame2);
      index = Math.max(0, Math.min(slides.length - 1, next));
      slides.forEach((slide, i2) => {
        slide.classList.toggle("is-lit", i2 === index);
        dots[i2].setAttribute("aria-pressed", String(i2 === index));
      });
      const from = reel.scrollLeft;
      const to = index * reel.clientWidth;
      if (!smooth || reduced2.matches || document.documentElement.dataset.motion === "paused" || from === to) {
        reel.scrollLeft = to;
        return;
      }
      const start = performance.now();
      function step(time) {
        const t = Math.max(0, Math.min(1, (time - start) / 210));
        reel.scrollLeft = to + (from - to) * (1 - t) ** 3;
        if (t < 1) frame2 = requestAnimationFrame(step);
      }
      frame2 = requestAnimationFrame(step);
    }
    reel.classList.add("is-interactive");
    reel.addEventListener("dragstart", (event) => event.preventDefault());
    reel.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button || window.visualViewport?.scale > 1) return;
      suppress = false;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    });
    reel.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointer?.id) return;
      const dx = pointer.x - event.clientX;
      if (!pointer.moving) {
        const dy = pointer.y - event.clientY;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
        if (Math.abs(dy) >= Math.abs(dx)) {
          pointer = null;
          return;
        }
        pointer.moving = true;
        suppress = true;
        cancelAnimationFrame(frame2);
        pointer.left = reel.scrollLeft;
        reel.setPointerCapture(event.pointerId);
      }
      reel.scrollLeft = pointer.left + dx;
    });
    reel.addEventListener("touchmove", (event) => {
      if (pointer?.moving && event.touches.length === 1 && event.cancelable) event.preventDefault();
    }, { passive: false });
    function settle(event) {
      if (event.pointerId !== pointer?.id) return;
      const start = pointer;
      pointer = null;
      if (!start.moving) return;
      const dx = start.x - event.clientX;
      const threshold = event.timeStamp - start.time < 230 ? 26 : reel.clientWidth * 0.19;
      const advance = event.type === "pointerup" && Math.abs(dx) > threshold;
      const previous = index;
      select(index + (advance ? Math.sign(dx) : 0));
      if (previous !== index) playSwipe(event, slides[index].dataset.route);
    }
    reel.addEventListener("pointerup", settle);
    reel.addEventListener("pointercancel", settle);
    reel.addEventListener("lostpointercapture", (event) => {
      if (event.target === reel) settle(event);
    });
    reel.addEventListener("click", (event) => {
      if (suppress && event.detail) event.preventDefault();
      suppress = false;
    }, true);
    slides.forEach((slide, i2) => slide.addEventListener("focus", () => select(i2, false)));
    dots.forEach((dot, i2) => dot.addEventListener("click", () => select(i2)));
    function align() {
      pointer = null;
      select(index, false);
    }
    new ResizeObserver(align).observe(reel);
    window.addEventListener("delavnica:motionchange", align);
    select(index, false);
  }

  // src/ui/mobile/stage.mjs
  function initMobileStage(playSwipe) {
    const compact2 = matchMedia("(max-width: 860px), (orientation: landscape) and (max-height: 500px) and (pointer: coarse)");
    const reduced2 = matchMedia("(prefers-reduced-motion: reduce)");
    const reel = document.querySelector(".feature-reel");
    if (!reel) return;
    initFeatureReel(reel, reduced2, playSwipe);
    const switcher = document.getElementById("quick-switch");
    const open = document.querySelector(".open-switch");
    const grip = switcher.querySelector(".switch-grip");
    const strip = document.querySelector(".tool-strip");
    const marker = () => strip.querySelector("[aria-current] .dock-light");
    const ease = "cubic-bezier(.16,.78,.26,1)";
    let drag;
    let lastLight;
    const running = /* @__PURE__ */ new Set();
    function animate(node, frames2, duration = 235) {
      if (!node?.animate || !compact2.matches || reduced2.matches || document.hidden || document.documentElement.dataset.motion === "paused") return;
      const motion = node.animate(frames2, { id: "mobile-stage", duration, easing: ease });
      running.add(motion);
      motion.onfinish = motion.oncancel = () => running.delete(motion);
    }
    function stop() {
      for (const motion of running) motion.cancel();
      running.clear();
    }
    open.hidden = false;
    open.addEventListener("click", () => {
      switcher.showModal();
      animate(switcher, [{ transform: "translateY(60%)" }, { transform: "none" }], 260);
    });
    switcher.addEventListener("click", (event) => {
      if (event.target.closest("a,button") || event.target === switcher && event.clientY < switcher.getBoundingClientRect().top) switcher.close();
    });
    grip.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button || event.target.closest("button")) return;
      drag = { top: event.clientY, id: event.pointerId };
      grip.setPointerCapture(event.pointerId);
    });
    grip.addEventListener("pointermove", (event) => {
      if (drag?.id !== event.pointerId) return;
      switcher.style.translate = "0 " + Math.max(0, event.clientY - drag.top) + "px";
    });
    function release(event) {
      if (drag?.id !== event.pointerId) return;
      const delta = event.clientY - drag.top;
      drag = null;
      switcher.style.removeProperty("translate");
      if (delta > 62 && event.type === "pointerup") switcher.close();
      else if (delta > 0) animate(switcher, [{ translate: "0 " + delta + "px" }, { translate: "0 0" }]);
    }
    grip.addEventListener("pointerup", release);
    grip.addEventListener("pointercancel", release);
    switcher.addEventListener("close", () => {
      drag = null;
      switcher.style.removeProperty("translate");
    });
    window.addEventListener("resize", () => {
      if (switcher.open && !open.offsetWidth) switcher.close();
    });
    window.addEventListener("delavnica:willnavigate", () => {
      lastLight = compact2.matches && marker()?.getBoundingClientRect();
      if (switcher.open) switcher.close();
      stop();
    });
    window.addEventListener("delavnica:routechange", ({ detail: { route, previous, swipe } }) => {
      if (!compact2.matches) return;
      const light = marker();
      if (light && lastLight?.width) {
        const tab = light.getBoundingClientRect();
        const dx = lastLight.left - tab.left;
        if (Math.abs(dx) > 1 && Math.abs(dx) < strip.clientWidth && tab.width === lastLight.width) {
          animate(light, [{ transform: "translateX(" + dx + "px)" }, { transform: "none" }], 207);
        }
      }
      if (swipe) return;
      const panel = document.querySelector('[data-panel="' + route + '"]');
      const sign = ROUTE_SEQUENCE.indexOf(route) > ROUTE_SEQUENCE.indexOf(previous) ? 1 : -1;
      const backdrop = panel.querySelector(".tool-header,.spotlight");
      const art = panel.querySelector(".tool-art,.is-lit .feature-art");
      animate(backdrop, [{ translate: "0 5px" }, { translate: "0 0" }]);
      animate(art, [
        { translate: sign * 25 + "px 9px", scale: ".89", rotate: sign * 9 + "deg" },
        { translate: "0 -2px", scale: "1.035", rotate: "-2deg", offset: 0.62 },
        { translate: "0 0", scale: "1", rotate: "0deg" }
      ], 415);
      animate(panel.querySelector(".promo,.launcher-head"), [
        { translate: "0 9px" },
        { translate: "0 0" }
      ], 255);
      animate(document.querySelector(".tool-strip [aria-current] .nav-art"), [
        { scale: ".9" },
        { scale: "1.14", offset: 0.48 },
        { scale: "1" }
      ], 265);
    });
    window.addEventListener("delavnica:dragstart", stop);
    window.addEventListener("delavnica:motionchange", stop);
    document.addEventListener("visibilitychange", stop);
  }

  // src/ui/flourishes.mjs
  var colors = ["#ffcc2e", "#53eaff", "#ff73b4", "#b69bff", "#88ee72"];
  var active = /* @__PURE__ */ new Set();
  var turn = Math.PI * 2;
  function clearFlourishes() {
    for (const layer of active) retire(layer);
  }
  function retire(layer) {
    for (const animation of layer.getAnimations({ subtree: true })) animation.cancel();
    active.delete(layer);
    layer.remove();
  }
  function frame(x2, y, size = 1, angle = 0, flip = 0, opacity = 1) {
    return { transform: `translate(${x2}px,${y}px) rotate(${angle}deg) rotateY(${flip}deg) scale(${size})`, opacity };
  }
  function flourish(origin, effect) {
    if (!origin?.animate || document.hidden || document.documentElement.dataset.motion === "paused" || matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches) return;
    const rect = origin.getBoundingClientRect();
    if (!rect.width || rect.bottom < 0 || rect.top >= innerHeight || rect.right < 0 || rect.left >= innerWidth) return;
    if (active.size >= 3) retire(active.values().next().value);
    const layer = document.createElement("span");
    layer.className = "flourish";
    layer.setAttribute("aria-hidden", "true");
    layer.style.setProperty("--x", rect.left + rect.width / 2 + "px");
    layer.style.setProperty("--y", rect.top + rect.height / 2 + "px");
    const radius = Math.max(26, Math.min(rect.width, rect.height, 160) * 0.48);
    const accent = getComputedStyle(origin).getPropertyValue("--accent");
    (origin.closest("dialog") || document.body).append(layer);
    active.add(layer);
    let pending = 0;
    function emit(shape, frames2, duration, delay = 0, color = accent) {
      const piece = document.createElement("i");
      piece.className = shape;
      piece.style.color = color;
      layer.append(piece);
      const motion = piece.animate(frames2, { id: "flourish-" + effect, duration, delay, fill: "both" });
      pending++;
      motion.onfinish = motion.oncancel = () => {
        if (--pending) return;
        layer.remove();
        active.delete(layer);
      };
    }
    function toss(shape, x2, height, endY, delay, index) {
      const frames2 = Array.from({ length: 11 }, (_, i2) => {
        const t = i2 / 10;
        const size = Math.min(1, t * 5, (1 - t) * 4);
        const spin = x2 < 0 ? -1 : 1;
        return frame(
          t * x2,
          endY * t - 4 * height * t * (1 - t),
          size,
          spin * t * (shape === "coin" ? 45 : 240),
          t * (shape === "coin" ? 540 : 250)
        );
      });
      emit(shape, frames2, 730 + index % 4 * 78, delay, colors[index % colors.length]);
    }
    function rays(shape, count2, distance, inward = false) {
      for (let i2 = 0; i2 < count2; i2++) {
        const a = i2 * turn / count2;
        const dx = Math.cos(a) * distance, dy = Math.sin(a) * distance;
        const frames2 = [
          frame(dx * 0.27, dy * 0.27, 0),
          frame(dx * 0.78, dy * 0.78, 1, 45),
          frame(dx, dy, 0.77, 95),
          frame(dx * 1.1, dy * 1.1, 0, 144)
        ];
        emit(shape, inward ? frames2.reverse() : frames2, 525, i2 % 3 * 48, colors[i2 % colors.length]);
      }
    }
    function ripples(shape, color) {
      for (let i2 = 0; i2 < 2; i2++) emit(shape, [
        frame(0, 0, 0.35, -14, 0, 0),
        frame(0, 0, radius / 37, 0),
        frame(0, 0, radius / 22, 8, 0, 0)
      ], 565, i2 * 120, i2 ? "#fff" : color);
    }
    switch (effect) {
      case "collect":
        emit("aura", [
          frame(0, 0, 1.8, 41, 0, 0),
          frame(0, 0, 1.25, 16, 0, 0.6),
          frame(0, 0, 0.96, -8, 0, 0.93),
          frame(0, 0, 0.1, -28, 0, 0)
        ], 555);
        break;
      case "league":
      case "vat":
      case "qif": {
        const trophy = effect === "league";
        const count2 = trophy ? 20 : 6;
        for (let i2 = 0; i2 < count2; i2++) {
          const side = i2 % 2 ? 1 : -1;
          const shape = trophy && i2 % 3 ? "ribbon" : "coin";
          toss(
            shape,
            side * (trophy ? 80 + i2 * 43 % 145 : 30 + i2 * 16),
            trophy ? 74 + i2 % 5 * 7 : radius + 21 + i2 % 3 * 12,
            trophy ? 210 : 18,
            i2 * 18,
            i2
          );
        }
        break;
      }
      case "jwt":
      case "mute":
        ripples("shockwave", effect === "jwt" ? "#78ffdd" : "#c1eaff");
        break;
      case "json":
      case "clear":
        rays("cube", 8, radius + 34, true);
        break;
      case "pdf":
      case "copy":
        for (let i2 = 0; i2 < 5; i2++) toss("sheet", (i2 - 2) * 43, radius + 38 + i2 % 2 * 24, 27, i2 * 54, i2);
        break;
      case "xml":
        for (let i2 = 0; i2 < 8; i2++) {
          const frames2 = Array.from({ length: 13 }, (_, j) => {
            const a = i2 * turn / 8 + j * 0.31, r = radius * (0.55 + j / 12);
            return frame(Math.cos(a) * r, Math.sin(a) * r, Math.sin(j * Math.PI / 12), j * 18);
          });
          emit("glitter", frames2, 750);
        }
        break;
      case "image-resizer":
        ripples("frame", accent);
        rays("glitter", 4, radius + 20);
        break;
      case "sound":
      case "bubbles":
        for (let i2 = 0; i2 < 7; i2++) {
          const x2 = (i2 - 3) * 18;
          const y = effect === "sound" ? 55 : -85;
          emit(effect === "sound" ? "note" : "bubble", [
            frame(0, 0, 0),
            frame(x2 * 0.75, y * 0.5, 0.82, -24),
            frame(x2, y * 0.82, 1, 12),
            frame(x2 * 1.13, y, 1.23, -10, 0, 0)
          ], 560 + i2 % 3 * 150, i2 * 55, colors[i2 % colors.length]);
        }
        break;
      case "bloom":
        emit("aura", [
          frame(0, 0, 0.08, 0, 0, 0),
          frame(0, 0, 0.72, 15, 0, 0.9),
          frame(0, 0, 1, 25, 0, 0.84),
          frame(0, 0, 1.19, 34, 0, 0.65),
          frame(0, 0, 2.45, 54, 0, 0.32),
          frame(0, 0, 4.6, 70, 0, 0)
        ], 820);
        rays("petal", 10, 74);
        break;
      case "jwt-generator":
        rays("spark", 12, radius + 23);
        break;
      case "land":
        for (let i2 = 0; i2 < 6; i2++) {
          const dx = (i2 % 2 ? 1 : -1) * (radius * 0.54 + i2 * 5);
          emit("puff", [
            frame(dx * 0.6, radius * 0.77, 0),
            frame(dx, radius * 0.81, 1),
            frame(dx * 1.41, radius * 0.66, 1.25, 0, 0, 0.66),
            frame(dx * 1.62, radius * 0.4, 0.64, 0, 0, 0)
          ], 396 + i2 * 21, i2 * 12);
        }
        break;
      default:
        rays("glitter", 7, radius + 18);
    }
  }

  // src/ui/tool-flight.mjs
  function visibleSquare(image) {
    if (!image) return null;
    const box = image.getBoundingClientRect();
    const size = Math.min(box.width, box.height);
    if (size < 1 || box.bottom <= 0 || box.top >= innerHeight || box.right <= 0 || box.left >= innerWidth) return null;
    return { x: box.x + (box.width - size) / 2, y: box.y + (box.height - size) / 2, size };
  }
  function initToolFlights(playLanding) {
    if (!Element.prototype.animate) return;
    const reduced2 = matchMedia("(prefers-reduced-motion: reduce)");
    const compact2 = matchMedia("(max-width: 860px), (orientation: landscape) and (max-height: 500px) and (pointer: coarse)");
    let candidate;
    let frame2;
    let active2;
    function enabled() {
      return !compact2.matches && !reduced2.matches && document.documentElement.dataset.motion !== "paused" && !document.hidden;
    }
    function clearFlight() {
      cancelAnimationFrame(frame2);
      if (!active2) return;
      active2.target.classList.remove("in-flight");
      for (const piece of active2.pieces) {
        piece.getAnimations().forEach((motion) => motion.cancel());
        piece.remove();
      }
      active2 = null;
    }
    document.addEventListener("click", (event) => {
      candidate = null;
      if (!enabled() || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[data-route]");
      if (!link || link.hasAttribute("download") || link.target && link.target !== "_self") return;
      const panel = document.querySelector("[data-panel]:not([hidden])");
      const destination = link.dataset.route;
      if (!panel || panel.dataset.panel === destination) return;
      const returning = destination === "overview";
      const source = returning ? panel.querySelector(".tool-art") : link.querySelector(".card-art, .nav-art, .promo-art");
      const from = visibleSquare(source);
      if (!from) return;
      const captured = { from, src: source.dataset.poster || source.src, destination, previous: panel.dataset.panel, trusted: event.isTrusted };
      candidate = captured;
      setTimeout(() => {
        if (candidate === captured) candidate = null;
      }, 0);
    }, true);
    function fly({ from, src, destination, previous, trusted }) {
      if (!enabled()) return;
      let target = destination === "overview" ? document.querySelector(`.tool-card[data-route="${previous}"] .card-art`) : document.querySelector(`[data-panel="${destination}"] .tool-art`);
      if (!visibleSquare(target)) target = document.querySelector(`.tool-nav-link[data-route="${destination}"] .nav-art`);
      const to = visibleSquare(target);
      if (!to) return;
      const x2 = to.x - from.x;
      const y = to.y - from.y;
      const distance = Math.hypot(x2, y);
      if (distance < 16) return;
      const copy = new Image();
      copy.className = "motion-flight";
      copy.alt = "";
      copy.setAttribute("aria-hidden", "true");
      copy.src = src;
      Object.assign(copy.style, { left: from.x + "px", top: from.y + "px", width: from.size + "px", height: from.size + "px" });
      document.body.append(copy);
      const scale = to.size / from.size;
      const lift = Math.min(90, distance * 0.28);
      const turn2 = x2 < 0 ? -19 : 19;
      const path = Array.from({ length: 17 }, (_, i2) => {
        const t = i2 / 16;
        const arc = 4 * t * (1 - t);
        const zoom = 1 + (scale - 1) * t + 0.13 * arc;
        return { transform: `translate(${x2 * t}px, ${y * t - lift * arc}px) rotate(${turn2 * arc}deg) scale(${zoom})` };
      });
      const timing = { duration: Math.min(590, 330 + distance / 4), easing: "cubic-bezier(.25,.53,.58,1)", fill: "both" };
      const animation = copy.animate(path, timing);
      target.classList.add("in-flight");
      active2 = { target, pieces: [copy] };
      for (let i2 = 1; i2 <= 4 && distance > 110; i2++) {
        const star = document.createElement("span");
        star.className = "motion-flight stardust";
        star.setAttribute("aria-hidden", "true");
        star.style.cssText = copy.style.cssText;
        star.style.setProperty("--diameter", 23 - i2 * 3 + "%");
        document.body.append(star);
        active2.pieces.push(star);
        star.animate(path, { ...timing, delay: i2 * 37, fill: "none" });
      }
      animation.onfinish = () => {
        if (active2?.pieces[0] !== copy) return;
        clearFlight();
        flourish(target, "land");
        if (trusted) playLanding();
      };
      animation.oncancel = () => {
        if (active2?.pieces[0] === copy) clearFlight();
      };
    }
    window.addEventListener("delavnica:routechange", (event) => {
      clearFlight();
      const captured = candidate;
      candidate = null;
      if (captured?.destination === event.detail.route) frame2 = requestAnimationFrame(() => fly(captured));
    });
    document.addEventListener("scroll", () => {
      if (active2) clearFlight();
    }, { capture: true, passive: true });
    window.addEventListener("resize", clearFlight);
    window.addEventListener("pagehide", clearFlight);
    window.addEventListener("delavnica:motionchange", clearFlight);
    document.addEventListener("visibilitychange", clearFlight);
  }

  // src/ui/launcher-motion.mjs
  function initLauncherMotion() {
    const tray = document.querySelector(".overview-grid");
    if (!tray) return;
    const filters = document.querySelector(".filters");
    filters.hidden = false;
    for (const button of filters.querySelectorAll("button")) {
      button.addEventListener("click", () => {
        const group = button.dataset.filter;
        for (const option of filters.querySelectorAll("button")) {
          option.setAttribute("aria-pressed", String(button === option));
        }
        tray.classList.toggle("is-filtered", group !== "all");
        tray.dataset.filter = group;
        for (const card of tray.querySelectorAll(".tool-card")) {
          card.hidden = group !== "all" && card.dataset.group !== group;
        }
      });
    }
    const finePointer = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const variables = ["--toy-tilt-x", "--toy-tilt-y", "--toy-light-x", "--toy-light-y"];
    let tile = null;
    let frame2 = 0;
    let x2 = 0;
    let y = 0;
    if ("IntersectionObserver" in window) {
      const visibility = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("toy-out-of-view", !entry.isIntersecting);
        }
      }, { rootMargin: "24px" });
      for (const card of tray.querySelectorAll(".tool-card")) visibility.observe(card);
    }
    function resetTilt() {
      cancelAnimationFrame(frame2);
      frame2 = 0;
      if (tile) {
        for (const name of variables) tile.style.removeProperty(name);
        tile = null;
      }
    }
    function updateTilt() {
      frame2 = 0;
      const box = tile.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const across = Math.max(0, Math.min(1, (x2 - box.left) / box.width));
      const down = Math.max(0, Math.min(1, (y - box.top) / box.height));
      tile.style.setProperty("--toy-tilt-x", (7 - 14 * down).toFixed(2) + "deg");
      tile.style.setProperty("--toy-tilt-y", (16 * across - 8).toFixed(2) + "deg");
      tile.style.setProperty("--toy-light-x", (100 * across).toFixed(1) + "%");
      tile.style.setProperty("--toy-light-y", (100 * down).toFixed(1) + "%");
    }
    tray.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch" || !finePointer.matches || document.documentElement.dataset.motion === "paused") return;
      const nextTile = event.target.closest(".tool-card");
      if (nextTile !== tile) {
        resetTilt();
        tile = nextTile;
      }
      if (!tile) return;
      x2 = event.clientX;
      y = event.clientY;
      if (!frame2) frame2 = requestAnimationFrame(updateTilt);
    }, { passive: true });
    tray.addEventListener("pointerleave", resetTilt);
    tray.addEventListener("pointercancel", resetTilt);
    finePointer.addEventListener("change", resetTilt);
    document.addEventListener("visibilitychange", resetTilt);
    window.addEventListener("blur", resetTilt);
    window.addEventListener("delavnica:motionchange", resetTilt);
    window.addEventListener("delavnica:routechange", resetTilt);
  }

  // src/ui/workspace-motion.mjs
  var bounce = [
    { scale: ".92 1.08", translate: "0 0", rotate: "-2deg" },
    { scale: "1.07 .9", translate: "0 5px", rotate: "3deg", offset: 0.22 },
    { scale: ".98 1.03", translate: "0 -6px", rotate: "-3deg", offset: 0.5 },
    { scale: "1.01 .99", translate: "0 1px", rotate: "1deg", offset: 0.75 },
    { scale: "1", translate: "0 0", rotate: "0deg" }
  ];
  var readout = [
    { translate: "0 4px", backgroundColor: "var(--pocket)" },
    { translate: "0 -2px", offset: 0.42 },
    { translate: "0 0" }
  ];
  var shake = [
    { translate: "0 0" },
    { translate: "4px 0" },
    { translate: "-3px 0" },
    { translate: "2px 0" },
    { translate: "0 0" }
  ];
  function initWorkspaceMotion() {
    if (!Element.prototype.animate) return;
    const reduced2 = window.matchMedia("(prefers-reduced-motion: reduce)");
    const running = /* @__PURE__ */ new Map();
    let panel = null;
    let list = null;
    let itemCount = 0;
    let reorderFrame = 0;
    function enabled() {
      return !reduced2.matches && !document.hidden && document.documentElement.dataset.motion !== "paused";
    }
    function play(element, name, keyframes, duration, delay = 0) {
      if (!element || !enabled()) return;
      running.get(element)?.cancel();
      const animation = element.animate(keyframes, {
        id: "igralnica-workspace-" + name,
        duration,
        delay,
        easing: "cubic-bezier(.2,.68,.29,1)"
      });
      running.set(element, animation);
      const finish = () => {
        if (running.get(element) === animation) running.delete(element);
        if (element.classList.contains("workspace-sparks")) element.remove();
      };
      animation.onfinish = animation.oncancel = finish;
    }
    function result(event) {
      if (!enabled() || event.detail.tool !== panel?.dataset.panel) return;
      const success = event.detail.success;
      if (!success) {
        play(panel.querySelector(".tool-art"), "wobble", shake, 380);
        return;
      }
      const labels = panel.querySelectorAll(".output-panel:has(.code-output, .code-block) > .panel-label");
      labels.forEach((label, index) => {
        play(label, "readout", readout, 620, index * 55);
        play(label.querySelector("span:last-child"), "score", [
          { scale: ".88 1.15" },
          { scale: "1.14 .93", rotate: "-4deg", offset: 0.36 },
          { scale: "1", rotate: "0deg" }
        ], 420, 130);
      });
      play(panel.querySelector("#image-resizer-downloads .artifact-link"), "download", bounce, 450);
    }
    const statusObserver = new MutationObserver(() => {
      const status = panel?.querySelector(".inline-status");
      if (status?.classList.contains("is-error")) {
        play(status, "error", shake, 320);
      } else if (list) {
        play(status, "file-status", [{ translate: "0 3px" }, { translate: "0 0" }], 210);
      }
    });
    const collectionObserver = new MutationObserver(() => {
      if (!list) return;
      const count2 = list.children.length;
      if (count2 > itemCount) {
        play(list.children[itemCount], "arrival", [
          { translate: "0 10px", scale: ".97" },
          { translate: "0 -2px", scale: "1", offset: 0.55 },
          { translate: "0 0" }
        ], 420);
      }
      itemCount = count2;
    });
    const toast = document.getElementById("toast");
    const toastObserver = new MutationObserver(() => {
      if (!toast.hidden) play(toast, "toast", [
        { translate: "0 13px", scale: ".91" },
        { translate: "0 -3px", scale: "1.025", offset: 0.5 },
        { translate: "0 0", scale: "1" }
      ], 420);
    });
    function reconnect() {
      statusObserver.disconnect();
      collectionObserver.disconnect();
      toastObserver.disconnect();
      cancelAnimationFrame(reorderFrame);
      running.forEach((animation) => animation.cancel());
      running.clear();
      list = null;
      panel = document.querySelector(".tool-panel:not([hidden]):not(.overview-panel):not(.is-swipe-target)");
      if (!enabled()) return;
      if (toast) toastObserver.observe(toast, { attributes: true, attributeFilter: ["data-toast-revision"] });
      if (!panel) return;
      const status = panel.querySelector(".inline-status");
      if (status) statusObserver.observe(status, { childList: true });
      list = panel.querySelector(".pdf-page-grid, .image-list");
      if (list) {
        itemCount = list.children.length;
        collectionObserver.observe(list, { childList: true });
      }
    }
    function press(event) {
      if (!enabled() || !panel?.contains(event.target)) return;
      const next = event.target.closest(".promo-next");
      if (next) {
        const promo = next.closest(".promo");
        play(next.querySelector("svg"), "spin", [{ rotate: "0deg" }, { rotate: "360deg" }], 480);
        play(promo.querySelector(".promo-art"), "swap", [
          { translate: "0 -100%", rotate: "-24deg" },
          { translate: "0 12%", rotate: "9deg", offset: 0.46 },
          { translate: "0 -4%", rotate: "-3deg", offset: 0.74 },
          { translate: "0 0", rotate: "0deg" }
        ], 510);
        play(promo.querySelector(".promo-copy"), "pitch", [
          { translate: "18px 0", opacity: 0.46 },
          { translate: "0 0", opacity: 1 }
        ], 320);
        return;
      }
      const control = event.target.closest(".button, .mini-button, .pdf-page-action, .artifact-link");
      if (!control) return;
      play(control, "press", [
        { scale: ".945 .91" },
        { scale: "1.025 1.055", offset: 0.43 },
        { scale: "1" }
      ], 325);
      if (!control.classList.contains("primary")) return;
      control.querySelector(".workspace-sparks")?.remove();
      const sparks = document.createElement("span");
      sparks.className = "workspace-sparks";
      sparks.setAttribute("aria-hidden", "true");
      control.append(sparks);
      play(sparks, "sparks", [
        { scale: ".35 .15", opacity: 0.7 },
        { scale: ".9 1", opacity: 1, offset: 0.35 },
        { scale: "1.04 1.25", opacity: 0 }
      ], 410);
    }
    function change(event) {
      if (!enabled() || !panel?.contains(event.target)) return;
      const zone = event.target.closest(".file-drop");
      if (zone) {
        const icon = zone.querySelector(".file-drop-icon");
        play(icon, "catch", bounce, 490);
        flourish(icon, "land");
      } else if (event.target.matches("select")) {
        play(event.target.closest("label")?.querySelector("span"), "select", [
          { rotate: "-6deg", scale: ".94" },
          { rotate: "3deg", scale: "1.03" },
          { rotate: "0deg", scale: "1" }
        ], 380);
      } else if (event.target.matches("input[type=checkbox]")) {
        flourish(event.target, event.target.checked ? "sparkle" : "mute");
      }
    }
    function movePage(event) {
      if (!enabled() || list?.id !== "pdf-pages" || !list.contains(event.target) || list.classList.contains("is-busy")) return;
      const target = event.target.closest(".pdf-page-card");
      if (!target) return;
      const action = event.target.closest("[data-action]")?.dataset.action;
      let other;
      if (event.type === "drop") {
        other = list.querySelector(".is-dragging");
        if (!other || other === target) return;
      } else if (event.type === "keydown") {
        if (!event.altKey || event.target.closest("button") || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        other = event.key === "ArrowLeft" ? target.previousElementSibling : target.nextElementSibling;
      } else if (action === "previous" || action === "next") {
        other = action === "previous" ? target.previousElementSibling : target.nextElementSibling;
      } else {
        if (action === "rotate-left" || action === "rotate-right") {
          play(target.querySelector(".pdf-page-preview"), "turn", [
            { rotate: action === "rotate-left" ? "8deg" : "-8deg", scale: ".92" },
            { rotate: "0deg", scale: "1" }
          ], 360);
        }
        return;
      }
      if (!other) return;
      const before = [target, other].map((card) => ({ card, x: card.offsetLeft, y: card.offsetTop }));
      cancelAnimationFrame(reorderFrame);
      reorderFrame = requestAnimationFrame(() => {
        for (const { card, x: x2, y } of before) {
          const dx = x2 - card.offsetLeft, dy = y - card.offsetTop;
          if (dx || dy) play(card, "reorder", [
            { translate: Math.max(-120, Math.min(120, dx)) + "px " + Math.max(-120, Math.min(120, dy)) + "px", scale: ".97" },
            { translate: "0 0", scale: "1" }
          ], 340);
        }
      });
    }
    const pages2 = document.getElementById("pdf-pages");
    for (const type of ["click", "keydown", "drop"]) pages2?.addEventListener(type, movePage, true);
    const main = document.getElementById("main-content");
    main.addEventListener("click", press, true);
    main.addEventListener("change", change, true);
    main.addEventListener("drop", change, true);
    window.addEventListener("delavnica:toolresult", result);
    window.addEventListener("delavnica:routechange", reconnect);
    window.addEventListener("delavnica:motionchange", reconnect);
    document.addEventListener("visibilitychange", reconnect);
    reduced2.addEventListener("change", reconnect);
    reconnect();
  }

  // src/ui/league.mjs
  var import_tool_registry2 = __toESM(require_tool_registry(), 1);
  var storageKey = "delavnica.league.v1";
  function scoresFrom(data) {
    const count2 = (n) => Number.isSafeInteger(n) && n >= 0 ? n : 0;
    return Object.fromEntries(import_tool_registry2.default.map(
      ({ id }) => [id, { views: count2(data?.[id]?.views), clicks: count2(data?.[id]?.clicks) }]
    ));
  }
  function initLeague() {
    const dialog = document.getElementById("league");
    const save = document.getElementById("league-persist");
    const note2 = dialog.querySelector(".league-note");
    const defaultNote = note2.textContent;
    const body = dialog.querySelector("tbody");
    const crowns = [...document.querySelectorAll(".tool-card .crown")];
    let scores = scoresFrom(null);
    const art = (id) => new URL("assets/igralnica/" + id + ".webp", window.DelavnicaRoot).href;
    const total = (id) => scores[id].views + scores[id].clicks;
    function award() {
      const best = Math.max(...import_tool_registry2.default.map((tool) => total(tool.id)));
      for (const crown of crowns) {
        const card = crown.closest(".tool-card");
        crown.hidden = !best || total(card.dataset.route) !== best;
        if (crown.hidden) card.removeAttribute("aria-description");
        else card.setAttribute("aria-description", crown.title);
      }
    }
    function sync(data) {
      save.checked = Boolean(data);
      if (data) scores = scoresFrom(JSON.parse(data));
      award();
      note2.textContent = save.checked ? "Za izbris shranjene lestvice odzna\u010Di to mo\u017Enost." : defaultNote;
    }
    function unavailable() {
      save.disabled = true;
      save.checked = false;
      note2.textContent = "Shranjevanje ni na voljo. Igra poteka le v tem zavihku.";
    }
    try {
      sync(localStorage.getItem(storageKey));
    } catch {
      unavailable();
    }
    function persist() {
      try {
        if (save.checked) localStorage.setItem(storageKey, JSON.stringify(scores));
        else localStorage.removeItem(storageKey);
        sync(localStorage.getItem(storageKey));
      } catch {
        unavailable();
      }
    }
    save.addEventListener("change", persist);
    window.addEventListener("storage", (event) => {
      if (event.key !== storageKey && event.key !== null) return;
      try {
        sync(event.newValue);
      } catch {
        unavailable();
      }
      if (dialog.open) standings();
    });
    function point(id, kind) {
      scores[id][kind]++;
      if (save.checked) persist();
      else award();
    }
    function standings() {
      const sorted = [...import_tool_registry2.default].sort((a, b) => total(b.id) - total(a.id));
      body.replaceChildren();
      let rank = 1;
      sorted.forEach(({ id, name, title }, index) => {
        if (index && total(id) < total(sorted[index - 1].id)) rank = index + 1;
        const row = body.insertRow();
        row.style.setProperty("--place", index);
        if (rank === 1 && total(id)) row.className = "winner";
        const link = document.createElement("a");
        link.dataset.route = id;
        link.dataset.rank = total(id) ? rank : "\u2013";
        link.href = routeUrl(id);
        link.title = title;
        const image = new Image(32, 32);
        image.alt = "";
        image.src = art(id);
        link.append(image, name);
        row.insertCell().append(link);
        for (const n of [scores[id].views, scores[id].clicks, total(id)]) row.insertCell().textContent = n;
      });
    }
    for (const button of document.querySelectorAll(".league-button")) {
      button.hidden = false;
      button.addEventListener("click", () => {
        standings();
        dialog.showModal();
      });
    }
    dialog.addEventListener("click", (event) => {
      if (event.target.closest("a")) dialog.close();
    });
    const panels = /* @__PURE__ */ new Map();
    for (const tool of import_tool_registry2.default) {
      let rotate = function() {
        const candidate = others[turn2++ % others.length];
        link.href = routeUrl(candidate.id);
        link.dataset.route = candidate.id;
        link.querySelector("img").src = art(candidate.id);
        link.querySelector("strong").textContent = candidate.name;
        link.querySelector(".promo-copy span").textContent = candidate.pitch;
      };
      const promotion = document.querySelector(`[data-panel="${tool.id}"] .promo`);
      const link = promotion.querySelector("a");
      const next = promotion.querySelector("button");
      const others = import_tool_registry2.default.filter((candidate) => candidate !== tool);
      let turn2 = others.findIndex((other) => other.id === tool.rival);
      next.hidden = false;
      next.addEventListener("click", rotate);
      link.addEventListener("click", () => point(link.dataset.route, "clicks"));
      link.addEventListener("auxclick", (event) => {
        if (event.button === 1) point(link.dataset.route, "clicks");
      });
      rotate();
      panels.set(tool.id, rotate);
    }
    function visit(id) {
      if (dialog.open) dialog.close();
      if (!panels.has(id)) return;
      point(id, "views");
    }
    visit(currentRoute());
    window.addEventListener("delavnica:routechange", ({ detail }) => {
      panels.get(detail.previous)?.();
      visit(detail.route);
    });
  }

  // src/ui/showtime.mjs
  function initShowtime() {
    const reduced2 = matchMedia("(prefers-reduced-motion: reduce)");
    const brand = document.querySelector(".brand-mark");
    const cup = document.querySelector(".league-cup");
    const cards = [...document.querySelectorAll(".card-art")];
    const playing = /* @__PURE__ */ new Map();
    let intro;
    let turn2 = 0;
    let timer;
    function enabled() {
      return !document.hidden && !reduced2.matches && document.documentElement.dataset.motion !== "paused";
    }
    function stop(image) {
      clearTimeout(playing.get(image)?.timer);
      playing.delete(image);
      if (image.dataset.poster) {
        image.src = image.dataset.poster;
        delete image.dataset.poster;
      }
    }
    async function play(image) {
      if (!image || !enabled() || playing.has(image)) return;
      const rect = image.getBoundingClientRect();
      if (!rect.width || rect.top >= innerHeight || rect.bottom <= 0) return;
      const take = new Image();
      const entry = {};
      playing.set(image, entry);
      take.src = image.src.replace(/\.(webp|png)$/, "-action.webp");
      try {
        await take.decode();
      } catch {
        if (playing.get(image) === entry) playing.delete(image);
        return;
      }
      if (playing.get(image) !== entry) return;
      if (!enabled() || image.closest("[hidden],.toy-out-of-view")) return stop(image);
      image.dataset.poster = image.src;
      image.src = take.src;
      entry.timer = setTimeout(() => stop(image), 1900);
    }
    function tick() {
      if (!enabled()) return;
      const onLauncher = currentRoute() === "overview";
      if (!document.querySelector("dialog[open], textarea:focus, input:focus, select:focus")) {
        const subjects = onLauncher ? cards.filter((image) => !image.closest("[hidden],.toy-out-of-view")) : [document.querySelector(".tool-panel:not([hidden]) .tool-art")];
        const featured = onLauncher && document.querySelector(".feature.is-lit .feature-art");
        if (turn2 % 7 === 3) play(brand);
        else if (turn2 % 3 === 0 && featured?.offsetWidth) play(featured);
        else if (subjects.length) play(subjects[turn2 % subjects.length]);
        turn2++;
      }
      timer = setTimeout(tick, onLauncher ? 1570 : 4900);
    }
    function skipIntro() {
      if (!intro) return;
      intro.remove();
      intro = null;
      document.removeEventListener("pointerdown", skipIntro, true);
      document.removeEventListener("keydown", skipIntro, true);
    }
    function launch() {
      if (!enabled() || !brand.animate || !(navigator.standalone || matchMedia("(display-mode: standalone)").matches)) return;
      const box = brand.getBoundingClientRect();
      const width = Math.min(innerWidth * 0.42, 212);
      const dx = box.x + box.width / 2 - innerWidth / 2;
      const dy = box.y + box.height / 2 - innerHeight / 2;
      const mark = new Image(width, width);
      mark.src = new URL("assets/igralnica/mark-action.webp", window.DelavnicaRoot).href;
      mark.alt = "";
      intro = document.createElement("div");
      intro.className = "launch-scene";
      intro.setAttribute("aria-hidden", "true");
      intro.append(mark);
      document.body.append(intro);
      document.addEventListener("pointerdown", skipIntro, true);
      document.addEventListener("keydown", skipIntro, true);
      mark.animate([
        { transform: "scale(.32) rotate(-23deg)" },
        { transform: "scale(1.13) rotate(6deg)", offset: 0.19 },
        { transform: "scale(1)", offset: 0.56 },
        { transform: `translate(${dx}px,${dy}px) scale(${box.width / width})` }
      ], { duration: 1540, easing: "cubic-bezier(.3,.6,.4,1)", fill: "both" });
      const fade = intro.animate([{ opacity: 1 }, { opacity: 1, offset: 0.64 }, { opacity: 0 }], 1580);
      fade.onfinish = skipIntro;
    }
    function reset() {
      skipIntro();
      clearTimeout(timer);
      playing.forEach((_, image) => stop(image));
      clearFlourishes();
      if (!enabled()) return;
      if (currentRoute() !== "overview") play(document.querySelector(".tool-panel:not([hidden]) .tool-art"));
      timer = setTimeout(tick, currentRoute() === "overview" ? 770 : 4350);
    }
    for (const image of [brand, ...cards, ...document.querySelectorAll(".feature-art,.tool-art")]) {
      let greet = function() {
        if (!enabled()) return;
        play(image);
        if (target.matches(".tool-card")) flourish(image, target.dataset.route);
      };
      const target = image.closest("a") || image;
      target.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "touch") greet();
      });
      target.addEventListener("focus", () => {
        if (target.matches(":focus-visible")) greet();
      });
    }
    document.querySelectorAll(".league-button").forEach((button) => button.addEventListener("click", () => {
      play(cup);
      flourish(cup, "league");
    }));
    cup.closest("dialog").addEventListener("close", () => stop(cup));
    document.addEventListener("click", (event) => {
      const button = event.target.closest("button, .artifact-link, .wordmark, summary");
      if (!button || !enabled()) return;
      if (button.matches("[data-filter]")) flourish(button, "bloom");
      else if (button.matches(".sound-switch")) flourish(button, button.getAttribute("aria-pressed") === "true" ? "sound" : "mute");
      else if (button.matches('[id$="-clear"]')) flourish(button, "clear");
      else if (button.matches("[data-copy-target], #qif-copy")) flourish(button, "copy");
      else if (button.matches('.artifact-link, [id$="-download"], [id$="-share"]')) flourish(button, "sparkle");
      else if (button.matches(".promo-next, .motion-switch, .wordmark, summary, .mobile-info-hint")) flourish(button, "bubbles");
    });
    let lastResult = -Infinity;
    window.addEventListener("delavnica:toolresult", (event) => {
      const { success, tool } = event.detail;
      if (!enabled() || tool !== currentRoute() || !success || performance.now() - lastResult < 800) return;
      const panel = document.querySelector(`[data-panel="${tool}"]`);
      if (panel.querySelector("textarea:focus")) return;
      lastResult = performance.now();
      const art = panel.querySelector(".tool-art");
      play(art);
      const box = art.getBoundingClientRect();
      const focus = box.width && box.bottom > 0 ? art : panel.querySelector(".button.primary");
      flourish(focus, "collect");
      flourish(focus, tool);
    });
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("delavnica:routechange", ({ detail }) => {
      reset();
      if (detail.swipe || !matchMedia("(max-width: 860px)").matches) return;
      const art = document.querySelector(".tool-panel:not([hidden]) .tool-art");
      if (art) flourish(art, detail.route);
    });
    window.addEventListener("delavnica:motionchange", reset);
    reset();
    launch();
  }

  // src/ui/music.mjs
  function initMusic() {
    const button = document.querySelector(".music-switch");
    const track = document.getElementById("background-music");
    if (!button || !track) return;
    track.src = new URL("assets/audio/valley-breeze.mp3", window.DelavnicaRoot).href;
    const key = "delavnica.musicOff";
    const level = 0.65;
    let enabled = true, muted = false, resume = false, frame2;
    try {
      enabled = localStorage.getItem(key) !== "1";
    } catch {
    }
    function sync() {
      button.hidden = false;
      button.disabled = muted;
      button.classList.toggle("is-off", muted || !enabled);
      button.setAttribute("aria-pressed", String(!track.paused));
      button.title = muted ? "Zvok je izklopljen" : track.paused ? "Predvajaj glasbo" : "Ustavi glasbo";
    }
    function fade(starting) {
      cancelAnimationFrame(frame2);
      const from = track.volume;
      const low = starting ? 0 : Math.min(from, level * 0.66);
      const start = performance.now();
      function step(now) {
        const t = Math.max(0, now - start);
        const release = Math.min(1, Math.max(0, (t - 180) / (starting ? 950 : 530)));
        track.volume = t < 63 ? from + (low - from) * t / 63 : low + (level - low) * release * (2 - release);
        if (release < 1) frame2 = requestAnimationFrame(step);
      }
      frame2 = requestAnimationFrame(step);
    }
    function play(explicit = false) {
      if (muted || !enabled || document.hidden) return;
      if (!track.paused) return fade(false);
      track.volume = 0;
      track.play().then(() => {
        if (!track.paused) fade(true);
      }).catch((error) => {
        if (explicit && error.name !== "AbortError") showToast("Brskalnik ne more predvajati glasbe.");
        sync();
      });
      sync();
    }
    function pause() {
      cancelAnimationFrame(frame2);
      track.pause();
      sync();
    }
    track.addEventListener("pause", () => {
      cancelAnimationFrame(frame2);
      sync();
    });
    button.addEventListener("click", (event) => {
      if (!event.isTrusted) return;
      enabled = track.paused;
      try {
        if (enabled) localStorage.removeItem(key);
        else localStorage.setItem(key, "1");
      } catch {
      }
      if (enabled) play(true);
      else pause();
    });
    function hide() {
      if (!track.paused) {
        resume = true;
        pause();
      }
    }
    function show() {
      if (resume && !document.hidden) {
        resume = false;
        play();
      }
    }
    document.addEventListener("visibilitychange", () => document.hidden ? hide() : show());
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", show);
    return {
      button,
      play,
      setMuted(value) {
        muted = value;
        if (muted) {
          resume = false;
          pause();
        } else sync();
      }
    };
  }

  // src/ui/sound-bank.mjs
  function voice(kind, attack = 3) {
    return (at, hz, ms, level, to = hz, rise = attack) => ({ kind, at, hz, ms, level, to, rise });
  }
  var note = voice("note", 5);
  var pluck = voice("pluck", 2);
  var bell = voice("bell", 2);
  var wood = voice("wood", 1);
  var air = voice("air", 7);
  var spring = voice("spring", 5);
  var swirl = voice("swirl", 18);
  function bubble(at, hz, level = 0.15) {
    return spring(at, hz, 96, level, hz * 2.45, 12);
  }
  function foot(at, hz = 175, level = 0.17) {
    return [wood(at, hz, 108, level, hz * 0.54), air(at, 820, 85, level * 0.78)];
  }
  function rustle(at, level = 0.24) {
    return [air(at, 1760, 144, level, 4400, 44), air(at + 48, 4800, 86, level * 0.56, 1750, 14)];
  }
  var bloom = [
    swirl(20, 310, 552, 0.053, 935, 210),
    air(115, 620, 560, 0.14, 3460, 310),
    bell(310, 1319, 350, 0.066),
    bell(388, 1976, 336, 0.042)
  ];
  var collect = [
    swirl(0, 1304, 355, 0.058, 495, 127),
    air(17, 2830, 283, 0.12, 470, 115),
    bell(276, 987.77, 369, 0.12),
    bell(312, 1480, 328, 0.066)
  ];
  var cues = {
    // Match the corresponding prop keyframes, including the second landing of the pig.
    emso: [
      note(0, 270, 162, 0.115, 202),
      note(132, 640, 275, 0.115, 824),
      note(277, 960, 270, 0.085),
      ...foot(16),
      pluck(118, 327, 315, 0.15, 455),
      bell(287, 1620, 256, 0.044)
    ],
    vat: [
      note(0, 880, 178, 0.096),
      note(126, 1175, 192, 0.086),
      note(261, 1760, 288, 0.078),
      wood(0, 462, 82, 0.15),
      wood(115, 580, 89, 0.125),
      wood(240, 655, 64, 0.117),
      bell(128, 2349, 168, 0.053),
      bell(263, 880, 342, 0.075)
    ],
    jwt: [
      note(0, 430, 125, 0.12, 327),
      note(132, 210, 146, 0.16, 116),
      note(293, 860, 222, 0.082),
      air(65, 1560, 185, 0.2, 3200, 94),
      ...foot(260, 247, 0.18),
      wood(295, 1480, 42, 0.11),
      bell(307, 1720, 165, 0.043)
    ],
    json: [
      note(0, 523, 193, 0.1),
      note(88, 659, 180, 0.105),
      note(220, 784, 176, 0.094),
      note(347, 1047, 234, 0.094),
      wood(5, 262, 132, 0.15),
      wood(90, 330, 125, 0.14),
      wood(217, 392, 110, 0.13),
      wood(344, 524, 129, 0.13),
      air(145, 2820, 204, 0.124, 535, 117)
    ],
    qif: [
      note(50, 1320, 219, 0.083),
      note(349, 1760, 305, 0.076),
      spring(0, 231, 211, 0.17, 510, 36),
      bell(108, 660, 234, 0.08),
      ...foot(298, 181, 0.12),
      spring(342, 299, 203, 0.156, 722, 28),
      bell(421, 880, 283, 0.091),
      ...foot(651, 205, 0.135)
    ],
    pdf: [
      note(0, 340, 168, 0.088, 284),
      note(106, 440, 159, 0.072, 522),
      note(251, 554, 245, 0.075, 497),
      ...rustle(0),
      ...rustle(97, 0.2),
      ...rustle(237, 0.155),
      air(303, 1230, 243, 0.17, 560, 78)
    ],
    xml: [
      note(0, 988, 153, 0.093),
      note(129, 659, 200, 0.088, 545),
      note(356, 988, 200, 0.093, 1095),
      swirl(53, 360, 435, 0.11, 1380, 244),
      air(86, 800, 402, 0.25, 3850, 205),
      bell(496, 1976, 173, 0.063)
    ],
    "jwt-generator": [
      note(0, 392, 177, 0.1),
      note(147, 587, 163, 0.09),
      note(334, 784, 265, 0.112),
      wood(0, 1080, 46, 0.092),
      air(57, 2450, 189, 0.142, 510, 65),
      wood(166, 674, 62, 0.13),
      wood(204, 916, 58, 0.094),
      bell(337, 1568, 320, 0.075),
      bell(399, 2349, 242, 0.032)
    ],
    "image-resizer": [
      note(0, 698, 138, 0.089, 500),
      note(111, 1046, 173, 0.082, 779),
      note(345, 1397, 186, 0.07),
      spring(0, 420, 270, 0.133, 129, 23),
      air(136, 2660, 221, 0.17, 680, 122),
      wood(338, 1270, 46, 0.125),
      air(352, 4110, 58, 0.24),
      wood(412, 344, 68, 0.125)
    ],
    overview: [
      note(0, 659, 232, 0.102),
      note(125, 988, 263, 0.086),
      pluck(0, 330, 355, 0.153),
      bubble(154, 510, 0.093),
      bubble(235, 683, 0.065)
    ],
    land: [...foot(0, 187, 0.13), air(22, 1260, 124, 0.106, 540, 24), wood(49, 295, 71, 0.06)],
    "filter-all": [
      ...bloom,
      ...[330, 392, 494, 587, 659, 784, 880, 988, 1319].map((hz, i2) => pluck(60 + i2 * 42, hz, 184, 0.115)),
      bell(465, 1568, 316, 0.063)
    ],
    "filter-generate": [
      ...bloom,
      ...foot(0),
      spring(15, 182, 232, 0.157, 615, 45),
      pluck(122, 440, 248, 0.152),
      pluck(190, 659, 276, 0.118),
      pluck(255, 880, 258, 0.087),
      bubble(435, 577, 0.09)
    ],
    "filter-code": [
      ...bloom,
      air(0, 3600, 202, 0.32, 500, 48),
      swirl(0, 1290, 217, 0.111, 278),
      wood(188, 392, 107, 0.19),
      wood(253, 587, 95, 0.15),
      wood(318, 784, 110, 0.13),
      wood(445, 392, 196, 0.114)
    ],
    "filter-files": [
      ...bloom,
      ...rustle(0, 0.34),
      ...rustle(99),
      ...rustle(184),
      pluck(23, 784, 224, 0.12),
      pluck(118, 659, 223, 0.12),
      pluck(217, 494, 285, 0.129),
      ...foot(463, 213, 0.125)
    ],
    cup: [
      note(0, 523, 252, 0.105),
      note(84, 659, 221, 0.094),
      note(168, 784, 224, 0.1),
      note(321, 1047, 373, 0.101),
      note(400, 1319, 382, 0.078),
      ...[262, 330, 392, 523, 659].map((hz, i2) => pluck([0, 84, 168, 321, 400][i2], hz, 333, 0.12)),
      ...[1568, 2093, 2637].map((hz, i2) => bell(513 + i2 * 75, hz, 330, 0.057 - i2 * 9e-3))
    ],
    sound: [
      note(0, 494, 162, 0.095),
      note(112, 740, 180, 0.082),
      note(331, 988, 257, 0.079),
      ...[247, 370, 494, 740].map((hz, i2) => pluck(111 * i2, hz, 213, 0.128)),
      bubble(459, 622, 0.06)
    ],
    pause: [wood(0, 526, 93, 0.123), wood(54, 263, 96, 0.14)],
    resume: [bubble(0, 308), bubble(88, 485, 0.118), bubble(147, 661, 0.08)],
    reel: [air(0, 472, 284, 0.213, 1345, 110), bubble(0, 227), bubble(99, 380, 0.12), bubble(224, 564, 0.09)],
    switcher: [spring(0, 194, 238, 0.16, 535, 40), ...[392, 494, 587, 784, 988].map((hz, i2) => wood(65 + i2 * 55, hz, 144, 0.125))],
    install: [...rustle(0), pluck(0, 880, 195, 0.107), pluck(109, 659, 209, 0.123), pluck(234, 440, 294, 0.134), ...foot(438, 208, 0.084)],
    open: [bubble(0, 368, 0.14), pluck(68, 784, 200, 0.114)],
    close: [spring(0, 740, 146, 0.134, 241, 11), wood(95, 231, 96, 0.123)],
    swap: [wood(0, 515, 57, 0.146), wood(55, 696, 60, 0.12), wood(112, 881, 64, 0.1), bubble(224, 500, 0.117)],
    press: [wood(0, 315, 92, 0.17, 183), air(0, 2350, 44, 0.126)],
    "reward-emso": [...collect, pluck(78, 494, 220, 0.115), bell(170, 740, 225, 0.108), bell(398, 1976, 288, 0.045)],
    "reward-vat": [...collect, ...[740, 988, 1480, 1976].map((hz, i2) => bell(54 + i2 * 57, hz, 207, 0.08))],
    "reward-jwt": [...collect, wood(65, 940, 55, 0.107), ...foot(105, 232, 0.127), bubble(157, 375, 0.084)],
    "reward-json": [...collect, ...[1480, 988, 740, 494].map((hz, i2) => wood(50 + i2 * 53, hz, 126, 0.11))],
    "reward-qif": [...collect, spring(26, 206, 166, 0.11, 460), bell(122, 740, 275, 0.097), bell(206, 1480, 270, 0.067)],
    "reward-pdf": [...collect, ...rustle(37), ...rustle(102), pluck(183, 494, 224, 0.123)],
    "reward-xml": [...collect, swirl(21, 278, 262, 0.105, 1480, 107), bell(171, 740, 263, 0.07)],
    "reward-jwt-generator": [...collect, wood(60, 545, 74, 0.11), pluck(113, 370, 224, 0.123), pluck(151, 494, 255, 0.107)],
    "reward-image-resizer": [...collect, bubble(83, 494, 0.114), air(172, 3450, 52, 0.23), wood(218, 919, 47, 0.094)],
    error: [spring(0, 313, 158, 0.119, 207), wood(116, 188, 178, 0.164, 143), pluck(128, 234, 182, 0.086, 204)],
    copy: [...rustle(0, 0.27), wood(18, 660, 89, 0.149), ...rustle(83, 0.195), wood(114, 987, 164, 0.109)],
    clear: [swirl(0, 970, 238, 0.095, 182, 33), air(0, 3232, 247, 0.224, 481, 123), wood(191, 188, 103, 0.14)],
    download: [pluck(0, 988, 163, 0.107), pluck(78, 740, 185, 0.117), bell(171, 494, 286, 0.15), ...foot(175, 164, 0.1)],
    share: [pluck(0, 494, 168, 0.126), air(10, 620, 208, 0.18, 2360, 76), bell(116, 988, 255, 0.099)],
    choose: [...rustle(0, 0.23), spring(28, 271, 160, 0.11, 458, 12)],
    drop: [...rustle(0, 0.19), ...foot(78), bubble(152, 372, 0.104)],
    check: [wood(0, 481, 68, 0.142), bell(52, 1046, 192, 0.084)],
    uncheck: [wood(0, 578, 83, 0.115), wood(40, 327, 108, 0.134)],
    select: [wood(0, 494, 76, 0.105), pluck(36, 740, 130, 0.088)],
    left: [...rustle(0), spring(25, 620, 142, 0.116, 280)],
    right: [...rustle(0), spring(25, 284, 142, 0.116, 661)],
    rotate: [air(0, 720, 229, 0.21, 3360, 80), swirl(0, 250, 214, 0.102, 542, 46), wood(144, 690, 82, 0.13)],
    remove: [...rustle(0, 0.235), spring(0, 495, 115, 0.127, 163), ...foot(91, 210, 0.106)],
    shuffle: [wood(0, 421, 79, 0.141), wood(49, 793, 72, 0.12), wood(103, 585, 90, 0.12), bell(151, 1175, 147, 0.075)],
    hour: [wood(0, 921, 79, 0.13), wood(106, 691, 78, 0.115), bell(231, 1380, 232, 0.076)]
  };

  // src/ui/cue-wav.mjs
  var sampleRate = 24e3;
  var tau = 2 * Math.PI;
  var frames = (ms) => Math.round(ms * sampleRate / 1e3);
  function mixPart(out, { kind, at, hz, to, level, ms, rise }) {
    const start = frames(at), size = frames(ms), attack = frames(rise);
    let pitch = hz, phase = 0, low = 0, band = 0;
    let seed = 169 + start + Math.round(hz);
    const step = (to / hz) ** (1 / size);
    const decay = Math.exp(-5 / (size - attack));
    let envelope = 1;
    for (let i2 = 0; i2 < size; i2++) {
      const t = i2 / sampleRate;
      let sample;
      switch (kind) {
        case "air": {
          seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
          const f = 2 * Math.sin(Math.PI * pitch / sampleRate);
          low += f * band;
          band += f * (seed / 2147483648 - 1 - low - 0.82 * band);
          sample = 0.37 * band + 0.18 * low;
          break;
        }
        case "wood":
          sample = Math.sin(phase) + 0.38 * envelope * Math.sin(phase * 2.71);
          break;
        case "pluck":
          sample = Math.sin(phase) + envelope * (0.39 * Math.sin(phase * 2.003) + 0.25 * Math.sin(phase * 3.01) + 0.13 * Math.sin(phase * 4.02));
          break;
        case "bell":
          sample = Math.sin(phase) + 0.33 * Math.sin(phase * 2.009) + 0.21 * envelope * Math.sin(phase * 3.134);
          break;
        case "spring":
          sample = Math.sin(phase + 0.34 * Math.sin(phase * 2)) + 0.14 * Math.sin(2 * phase);
          break;
        case "swirl":
          sample = (0.74 + 0.26 * Math.sin(tau * 19 * t)) * (Math.sin(phase) + 0.4 * Math.sin(phase * 1.503));
          break;
        default:
          sample = Math.sin(phase);
      }
      const gain = i2 < attack ? i2 / attack : envelope;
      out[start + i2] += sample * level * gain * Math.min(1, (size - i2) / 48);
      if (i2 >= attack) envelope *= decay;
      const vibrato = kind === "swirl" ? 1 + 0.064 * Math.sin(tau * 13 * t) : 1;
      phase += tau * pitch * vibrato / sampleRate;
      pitch *= step;
    }
  }
  function renderCue(parts, includeNotes = true) {
    const length = Math.max(...parts.map((p) => frames(p.at + p.ms)));
    const out = new Float32Array(length + frames(58));
    for (const part of parts) {
      if (includeNotes || part.kind !== "note") mixPart(out, part);
    }
    for (let i2 = length - 1; i2 >= 0; i2--) {
      out[i2 + frames(31)] += out[i2] * 0.105;
      out[i2 + frames(58)] += out[i2] * 0.062;
    }
    return out;
  }
  function cueWav(samples) {
    const bytes = new Uint8Array(44 + samples.length * 2);
    const view = new DataView(bytes.buffer);
    const label = (at, text) => bytes.set(new TextEncoder().encode(text), at);
    label(0, "RIFF");
    view.setUint32(4, bytes.length - 8, true);
    label(8, "WAVEfmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    label(36, "data");
    view.setUint32(40, samples.length * 2, true);
    for (let i2 = 0; i2 < samples.length; i2++) {
      view.setInt16(44 + 2 * i2, Math.round(32767 * Math.max(-1, Math.min(1, samples[i2]))), true);
    }
    let raw = "";
    for (let i2 = 0; i2 < bytes.length; i2 += 8192) raw += String.fromCharCode(...bytes.subarray(i2, i2 + 8192));
    return "data:audio/wav;base64," + btoa(raw);
  }

  // src/ui/sound-player.mjs
  function createSoundPlayer(onUnavailable) {
    const Context = window.AudioContext || window.webkitAudioContext;
    const buffers = /* @__PURE__ */ new Map();
    const playing = /* @__PURE__ */ new Set();
    let context, media, accent;
    let gesture = 0;
    function stop() {
      gesture++;
      media?.pause();
      accent?.pause();
      media = accent = null;
      if (context && context.state !== "closed") void context.close().catch(() => {
      });
      context = null;
      playing.clear();
      buffers.clear();
    }
    function instrument(id) {
      if (!buffers.has(id)) {
        const samples = renderCue(cues[id], false);
        const buffer = context.createBuffer(1, samples.length, sampleRate);
        buffer.getChannelData(0).set(samples);
        buffers.set(id, buffer);
      }
      return buffers.get(id);
    }
    function schedule(id, { follow, quiet }) {
      const source = context.createBufferSource();
      source.buffer = instrument(id);
      const start = context.currentTime;
      if (!follow) {
        for (const old of playing) {
          old.gain.cancelScheduledValues(start);
          old.gain.setTargetAtTime(0, start, 6e-3);
        }
        playing.clear();
      }
      const mix = context.createGain();
      mix.gain.value = quiet ? 0.32 : 1;
      mix.connect(context.destination);
      playing.add(mix);
      source.onended = () => {
        playing.delete(mix);
        mix.disconnect();
      };
      source.connect(mix);
      source.start(start);
      for (const part of cues[id]) {
        if (part.kind !== "note") continue;
        const osc = context.createOscillator();
        const volume = context.createGain();
        const at = start + part.at / 1e3;
        const end = at + part.ms / 1e3;
        osc.frequency.setValueAtTime(part.hz, at);
        osc.frequency.exponentialRampToValueAtTime(part.to, end);
        volume.gain.setValueAtTime(0, at);
        volume.gain.linearRampToValueAtTime(part.level, at + part.rise / 1e3);
        volume.gain.exponentialRampToValueAtTime(part.level * Math.exp(-5), end);
        volume.gain.linearRampToValueAtTime(0, end + 2e-3);
        osc.connect(volume).connect(mix);
        osc.start(at);
        osc.stop(end + 3e-3);
      }
    }
    async function play(id, options = {}) {
      if (document.hidden || !Object.hasOwn(cues, id)) return;
      const { quiet, follow, preview } = options;
      if (quiet && (Context ? context?.state !== "running" || playing.size : !media?.ended || accent && !accent.paused)) return;
      const ticket = follow ? gesture : ++gesture;
      const current = () => gesture === ticket && !document.hidden;
      async function fallback() {
        if (!current()) return;
        try {
          if (!follow) accent?.pause();
          const channel = follow ? accent ||= new Audio() : media ||= new Audio();
          channel.volume = quiet ? 0.32 : 1;
          channel.src = cueWav(renderCue(cues[id]));
          await channel.play();
        } catch {
          if (preview && current()) onUnavailable();
        }
      }
      if (!Context) return fallback();
      try {
        if (!context || context.state === "closed") {
          if (follow) return;
          context = new Context({ latencyHint: "interactive" });
        }
        if (context.state !== "running") {
          await Promise.race([context.resume(), new Promise((resolve) => setTimeout(resolve, 300))]);
          if (!current()) return;
          if (context.state !== "running") return fallback();
        }
        if (current()) {
          media?.pause();
          accent?.pause();
          schedule(id, options);
        }
      } catch {
        return fallback();
      }
    }
    return { play, stop };
  }

  // src/ui/sound.mjs
  var actions = [
    [".league-button", "cup"],
    [".open-switch", "switcher"],
    [".feature-dots button", "reel"],
    [".install-help-button, .pwa-action", "install"],
    [".guide-close, .mobile-info-close, details[open] summary", "close"],
    [".mobile-info-hint, summary", "open"],
    [".motion-switch[aria-pressed=true]", "resume"],
    [".motion-switch", "pause"],
    [".promo-next", "swap"],
    ["[data-copy-target], #qif-copy", "copy"],
    ['[id$="-clear"]', "clear"],
    ['.artifact-link, [id$="-download"]', "download"],
    ['[id$="-share"]', "share"],
    [".file-drop", "choose"],
    ['[data-action="previous"]', "left"],
    ['[data-action="next"]', "right"],
    ['[data-action^="rotate-"]', "rotate"],
    ['[data-action="delete"], .image-list button', "remove"],
    ["#jwt-generator-random", "shuffle"],
    ["#jwt-generator-hour", "hour"]
  ];
  function clickCue(target) {
    if (target.dataset.route) return target.dataset.route;
    if (target.dataset.filter) return "filter-" + target.dataset.filter;
    if (target.matches("input[type=checkbox]")) return target.checked ? "check" : "uncheck";
    return actions.find(([selector]) => target.matches(selector))?.[1] || "press";
  }
  function initSound() {
    const button = document.querySelector(".sound-switch");
    const player = createSoundPlayer(() => showToast("Brskalnik ne more predvajati zvoka."));
    const music = initMusic();
    const key = "delavnica.muted";
    const reduced2 = matchMedia("(prefers-reduced-motion: reduce)");
    let muted = false;
    let pending, hovering, dwell;
    try {
      muted = localStorage.getItem(key) === "1";
    } catch {
    }
    function sync() {
      music?.setMuted(muted);
      button.hidden = false;
      button.setAttribute("aria-pressed", String(!muted));
      button.title = muted ? "Vklopi zvok" : "Izklopi zvok";
    }
    function play(id, options) {
      if (muted) return;
      void player.play(id, options);
      if (!options?.quiet && !options?.follow) music?.play();
    }
    function leave() {
      clearTimeout(dwell);
      hovering = null;
    }
    function reset() {
      pending = null;
      leave();
    }
    function stop() {
      reset();
      player.stop();
    }
    sync();
    button.addEventListener("click", (event) => {
      muted = !muted;
      try {
        if (muted) localStorage.setItem(key, "1");
        else localStorage.removeItem(key);
      } catch {
      }
      if (muted) stop();
      sync();
      if (!muted && event.isTrusted) play("sound", { preview: true });
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
    });
    window.addEventListener("pagehide", stop);
    window.addEventListener("delavnica:willnavigate", reset);
    window.addEventListener("delavnica:motionchange", leave);
    const tray = document.querySelector(".overview-grid");
    tray.addEventListener("pointermove", (event) => {
      if (!event.isTrusted || event.pointerType !== "mouse" || muted || reduced2.matches || document.documentElement.dataset.motion === "paused") return;
      const card = event.target.closest(".tool-card");
      if (hovering === card) return;
      leave();
      hovering = card;
      if (card) dwell = setTimeout(() => {
        if (!card.hidden && card.matches(":hover")) play(card.dataset.route, { quiet: true });
      }, 155);
    }, { passive: true });
    tray.addEventListener("pointerleave", leave);
    document.addEventListener("click", (event) => {
      if (!event.isTrusted || event.defaultPrevented || event.target.matches("input[type=file]")) return;
      reset();
      const target = event.target.closest("button, a[data-route], .artifact-link, .file-drop, summary, input[type=checkbox]");
      if (!target || muted || target === button || target === music?.button || target.matches(":disabled")) return;
      if (target.matches(".primary, #json-minify, #jwt-verify, #pdf-share")) pending = currentRoute();
      play(clickCue(target));
    }, true);
    document.addEventListener("keydown", (event) => {
      if (!event.isTrusted || event.repeat || muted) return;
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && currentRoute() !== "overview") {
        pending = currentRoute();
        play("press");
      } else if (event.key === "Escape" && document.querySelector(":is(dialog[open], :popover-open)")) {
        play("close");
      } else if (event.altKey && event.target.closest(".pdf-page-card")) {
        if (event.key === "ArrowLeft") play("left");
        if (event.key === "ArrowRight") play("right");
      }
    }, true);
    document.addEventListener("input", () => {
      pending = null;
    }, true);
    function change(event) {
      if (!event.isTrusted || muted) return;
      const zone = event.target.closest(".file-drop");
      if (zone) {
        pending = zone.id === "qif-drop-zone" ? "qif" : null;
        play("drop");
      } else if (event.target.matches("select")) {
        play("select");
      } else if (event.target.closest(".pdf-page-card")) {
        play("swap");
      }
    }
    document.addEventListener("change", change, true);
    document.addEventListener("drop", change, true);
    window.addEventListener("delavnica:toolresult", ({ detail: { tool, success, manual } }) => {
      if (pending !== tool) return;
      pending = null;
      if (manual && tool === currentRoute()) play(success ? "reward-" + tool : "error", { follow: true });
    });
    return {
      playSwipe(event, route) {
        if (event.isTrusted) play(route);
      },
      playLanding() {
        play("land", { follow: true });
      }
    };
  }

  // src/ui/tools/emso.mjs
  function initEmsoTool() {
    const form = byId("emso-form");
    const dateInput = byId("emso-date");
    const clearDateButton = byId("emso-date-clear");
    const genderInput = byId("emso-gender");
    const ageInput = byId("emso-age");
    const countInput = byId("emso-count");
    const output = byId("emso-output");
    const outputCount = byId("emso-output-count");
    const status = byId("emso-status");
    const today = utcToday();
    dateInput.max = today.toISOString().slice(0, 10);
    capAtMaximum(countInput, 5e3, function() {
      setStatus(status, "Koli\u010Dina je omejena na najve\u010D 5.000 zapisov.", false);
    });
    function syncDateControls(announce) {
      const adultOnly = ageInput.value === "adult";
      if (adultOnly) {
        dateInput.value = "";
      }
      dateInput.disabled = adultOnly;
      clearDateButton.disabled = adultOnly || !dateInput.value;
      if (announce) {
        setStatus(
          status,
          adultOnly ? "Datum rojstva je izklopljen. Ob generiranju bodo starosti naklju\u010Dne in vedno 18+." : "Datum rojstva lahko izberete ali pustite prazen za naklju\u010Dno starost.",
          false
        );
      }
    }
    dateInput.addEventListener("input", function() {
      clearDateButton.disabled = !dateInput.value;
    });
    clearDateButton.addEventListener("click", function() {
      dateInput.value = "";
      syncDateControls(false);
      dateInput.focus();
      setStatus(status, "Datum rojstva je po\u010Di\u0161\u010Den; uporabljen bo naklju\u010Den datum.", false);
    });
    ageInput.addEventListener("change", function() {
      syncDateControls(true);
    });
    api.register("emso", {
      apply(args) {
        countInput.value = String(args.count);
        dateInput.value = args.date;
        genderInput.value = args.gender;
        ageInput.value = args.adultOnly ? "adult" : "any";
        syncDateControls(false);
      },
      progress() {
        setStatus(status, "Generiranje\u2026", false);
      },
      render(result, args) {
        output.value = result.identifiers.join("\n");
        outputCount.textContent = result.count + " ZAPISOV";
        setStatus(status, args.adultOnly ? "Generirane so naklju\u010Dne osebe, stare najmanj 18 let; vsi zapisi so kontrolno preverjeni." : "Generirano in kontrolno preverjeno v tem brskalniku.", false);
      },
      error(error) {
        setStatus(status, localizedError(error), true);
      },
      settled(cancelled) {
        if (cancelled) setStatus(status, "Opravilo je preklicano.", false);
      }
    });
    form.addEventListener("input", () => api.invalidate("emso"));
    form.addEventListener("change", () => api.invalidate("emso"));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      void api.execute("generate_emso", { count: core.clampCount(countInput.value, 5e3), date: dateInput.value, gender: genderInput.value, adultOnly: ageInput.value === "adult" }, { source: "manual" });
    });
    syncDateControls(false);
    form.requestSubmit();
  }

  // src/ui/tools/vat.mjs
  function initVatTool() {
    const form = byId("vat-form");
    const countInput = byId("vat-count");
    const prefixInput = byId("vat-prefix");
    const output = byId("vat-output");
    const outputCount = byId("vat-output-count");
    const status = byId("vat-status");
    capAtMaximum(countInput, 5e3, function() {
      setStatus(status, "Koli\u010Dina je omejena na najve\u010D 5.000 zapisov.", false);
    });
    api.register("vat", {
      apply(args) {
        countInput.value = String(args.count);
        prefixInput.checked = args.prefix;
      },
      progress() {
        setStatus(status, "Generiranje\u2026", false);
      },
      render(result, args) {
        output.value = result.identifiers.join("\n");
        outputCount.textContent = result.count + " ZAPISOV";
        setStatus(status, "Generirano in lokalno preverjeno po modulu 11.", false);
      },
      error(error) {
        setStatus(status, localizedError(error), true);
      },
      settled(cancelled) {
        if (cancelled) setStatus(status, "Opravilo je preklicano.", false);
      }
    });
    form.addEventListener("input", () => api.invalidate("vat"));
    form.addEventListener("change", () => api.invalidate("vat"));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      void api.execute("generate_si_tax_numbers", { count: core.clampCount(countInput.value, 5e3), prefix: prefixInput.checked }, { source: "manual" });
    });
    form.requestSubmit();
  }

  // src/ui/tools/jwt.mjs
  function readableClaimValue(claim, value) {
    if (["exp", "nbf", "iat"].includes(claim) && typeof value === "number") {
      try {
        return new Date(value * 1e3).toISOString() + " (" + value + ")";
      } catch (error) {
        return String(value);
      }
    }
    if (typeof value === "string") {
      return value;
    }
    try {
      return JSON.stringify(value);
    } catch (error) {
      return String(value);
    }
  }
  function renderClaimChecks(analysis) {
    const container = byId("jwt-claims");
    container.replaceChildren();
    const stateLabels = {
      absent: "MANJKA",
      invalid: "NEVELJAVNO",
      valid: "VELJAVNO",
      warning: "OPOZORILO",
      info: "PODATEK"
    };
    function claimMessage(check) {
      if (check.state === "absent") {
        return {
          exp: "\u010Cas poteka ni dolo\u010Den.",
          nbf: "\u010Cas za\u010Detka veljavnosti ni omejen.",
          iat: "\u010Cas izdaje ni dolo\u010Den."
        }[check.claim] || "Zahtevek ni podan.";
      }
      if (check.state === "info") {
        return "Zahtevek je prisoten.";
      }
      if (check.claim === "exp") {
        return check.state === "valid" ? "\u017Deton \u0161e ni potekel." : "\u017Deton je potekel ali ima neveljaven \u010Das poteka.";
      }
      if (check.claim === "nbf") {
        return check.state === "valid" ? "\u017Deton je \u017Ee veljaven." : "\u017Deton \u0161e ni za\u010Del veljati ali ima neveljaven \u010Das.";
      }
      if (check.claim === "iat") {
        return check.state === "warning" ? "\u010Cas izdaje je v prihodnosti; preverite uro sistema." : "\u010Cas izdaje je smiseln.";
      }
      return check.message;
    }
    analysis.checks.forEach(function(check) {
      const row = document.createElement("div");
      row.className = "claim-row";
      const name = document.createElement("strong");
      const details = document.createElement("span");
      name.textContent = check.claim.toUpperCase() + " / " + (stateLabels[check.state] || check.state.toUpperCase());
      details.textContent = check.value === void 0 ? claimMessage(check) : readableClaimValue(check.claim, check.value) + " \u2014 " + claimMessage(check);
      row.append(name, details);
      container.appendChild(row);
    });
  }
  function initJwtTool() {
    const input = byId("jwt-input");
    const parseButton = byId("jwt-parse");
    const clearButton = byId("jwt-clear");
    const results = byId("jwt-results");
    const headerOutput = byId("jwt-header-output");
    const payloadOutput = byId("jwt-payload-output");
    const size = byId("jwt-size");
    const status = byId("jwt-status");
    const structureState = byId("jwt-structure-state");
    const timeState = byId("jwt-time-state");
    const signatureState = byId("jwt-signature-state");
    const key = byId("jwt-key");
    const keyLabel = byId("jwt-key-label");
    const keyEncodingField = byId("jwt-key-encoding-field");
    const keyEncoding = byId("jwt-key-encoding");
    const verifyButton = byId("jwt-verify");
    const verifyHelp = byId("jwt-verify-help");
    let parseTimer = 0;
    let activeToken = "";
    function resetValidation() {
      activeToken = "";
      results.hidden = true;
      headerOutput.textContent = "";
      payloadOutput.textContent = "";
      setValidationState(structureState, "\u010CAKANJE", "neutral");
      setValidationState(timeState, "\u010CAKANJE", "neutral");
      setValidationState(signatureState, "NI PREVERJEN", "neutral");
      verifyButton.disabled = true;
    }
    function parseToken() {
      if (!input.value.trim()) {
        api.invalidate("jwt");
        resetValidation();
        setStatus(status, "Za za\u010Detek prilepite \u017Eeton.", false);
        return;
      }
      return api.execute("inspect_jwt", { token: input.value, key: key.value, keyEncoding: keyEncoding.value }, { source: "manual" });
    }
    function renderInspection(result) {
      const parsed = result.structure;
      const analysis = result.claims;
      const algorithm = core.JWT_ALGORITHMS[parsed.algorithm];
      activeToken = input.value.trim();
      headerOutput.textContent = JSON.stringify(parsed.header, null, 2);
      payloadOutput.textContent = JSON.stringify(parsed.payload, null, 2);
      renderClaimChecks(analysis);
      results.hidden = false;
      setValidationState(structureState, "VELJAVNO", "valid");
      setValidationState(timeState, analysis.valid ? "VELJAVNO" : "NEVELJAVNO", analysis.valid ? "valid" : "invalid");
      setValidationState(signatureState, "NI PREVERJEN", "neutral");
      if (algorithm) {
        const usesSecret = algorithm.family === "hmac";
        keyLabel.textContent = usesSecret ? "Skrivnost HMAC" : "Javni klju\u010D PEM (SPKI)";
        key.placeholder = usesSecret ? "Vnesite skupno skrivnost" : "-----BEGIN PUBLIC KEY-----";
        keyEncodingField.hidden = !usesSecret;
        verifyButton.disabled = false;
        verifyHelp.textContent = "Zaznan algoritem " + parsed.algorithm + ". " + (usesSecret ? "Vnesite skupno skrivnost, s katero je bil \u017Eeton podpisan." : "Prilepite ustrezni javni klju\u010D SPKI.");
      } else {
        keyLabel.textContent = "Klju\u010D za preverjanje";
        keyEncodingField.hidden = true;
        verifyButton.disabled = true;
        verifyHelp.textContent = parsed.algorithm.toLowerCase() === "none" ? "Nepodpisani \u017Eetoni se raz\u010Dlenijo, vendar se nikoli ne ozna\u010Dijo kot veljavno podpisani." : "Lokalni preverjevalnik tega algoritma ne podpira.";
      }
      setStatus(
        status,
        "\u017Deton " + parsed.algorithm + " je raz\u010Dlenjen. Zahtevki so preverjeni, podpis pa \u0161e ne.",
        !analysis.valid
      );
      if (result.signature.state !== "unchecked") {
        const verification = result.signature;
        setValidationState(signatureState, verification.state === "error" ? "NAPAKA" : verification.valid ? "VELJAVNO" : "NEVELJAVNO", verification.valid ? "valid" : "invalid");
        setStatus(status, verification.state === "error" ? localizedError(new Error(verification.message)) : verification.valid ? "Podpis je uspe\u0161no preverjen z " + verification.algorithm + "." : "Preverjanje podpisa ni uspelo. Klju\u010D ali \u017Eeton se ne ujema.", !verification.valid);
      }
    }
    api.register("jwt", {
      apply(args) {
        window.clearTimeout(parseTimer);
        input.value = args.token;
        key.value = args.key;
        keyEncoding.value = args.keyEncoding;
        size.textContent = core.formatBytes(core.utf8Size(args.token));
      },
      progress(args) {
        verifyButton.disabled = true;
        setValidationState(signatureState, args.verifySignature ? "PREVERJANJE" : "NI PREVERJEN", "neutral");
        setStatus(status, args.verifySignature ? "Preverjanje z brskalni\u0161kim vmesnikom Web Crypto\u2026" : "Raz\u010Dlenjevanje \u017Eetona\u2026", false);
      },
      render: renderInspection,
      error(error) {
        resetValidation();
        setValidationState(structureState, error.code === "INVALID_ARGUMENT" ? "NI PREVERJENO" : "NEVELJAVNO", error.code === "INVALID_ARGUMENT" ? "neutral" : "invalid");
        setValidationState(timeState, "NI PREVERJENO", "neutral");
        setStatus(status, localizedError(error), true);
      },
      settled(cancelled) {
        if (cancelled) {
          setValidationState(signatureState, "NI PREVERJEN", "neutral");
          setStatus(status, "Opravilo je preklicano.", false);
          verifyButton.disabled = !activeToken;
        }
      }
    });
    input.addEventListener("input", function() {
      api.invalidate("jwt");
      resetValidation();
      size.textContent = core.formatBytes(core.utf8Size(input.value));
      window.clearTimeout(parseTimer);
      parseTimer = window.setTimeout(parseToken, 180);
    });
    parseButton.addEventListener("click", parseToken);
    clearButton.addEventListener("click", function() {
      window.clearTimeout(parseTimer);
      api.invalidate("jwt");
      input.value = "";
      key.value = "";
      size.textContent = "0 B";
      resetValidation();
      setStatus(status, "Za za\u010Detek prilepite \u017Eeton.", false);
      input.focus();
    });
    for (const control of [key, keyEncoding]) control.addEventListener("input", () => {
      api.invalidate("jwt");
      setValidationState(signatureState, "NI PREVERJEN", "neutral");
    });
    verifyButton.addEventListener("click", function() {
      if (!input.value.trim()) return parseToken();
      if (!key.value) {
        setStatus(status, "Vnesite skrivnost ali javni klju\u010D za preverjanje.", true);
        key.focus();
        return;
      }
      void api.execute("inspect_jwt", { token: input.value, verifySignature: true, key: key.value, keyEncoding: keyEncoding.value }, { source: "manual" });
    });
  }

  // src/ui/tools/json.mjs
  var AUTO_FORMAT_LIMIT = 2 * 1024 * 1024;
  function initJsonTool() {
    const input = byId("json-input");
    const output = byId("json-output");
    const indentInput = byId("json-indent");
    const sortInput = byId("json-sort");
    const inputSize = byId("json-input-size");
    const outputSize = byId("json-output-size");
    const status = byId("json-status");
    const formatButton = byId("json-format");
    const minifyButton = byId("json-minify");
    const clearButton = byId("json-clear");
    let formatTimer = 0;
    function format(minify, automatic) {
      const source = input.value.trim();
      if (!source) {
        output.value = "";
        outputSize.textContent = "0 B";
        setStatus(status, "Prilepite JSON za oblikovanje.", false);
        return;
      }
      if (automatic && source.length > AUTO_FORMAT_LIMIT) {
        setStatus(status, "Zaznan je velik vnos. Ko ste pripravljeni, pritisnite OBLIKUJ.", false);
        return;
      }
      void api.execute("format_json", { text: input.value, indent: indentInput.value === "tab" ? "tab" : Number(indentInput.value), minify: Boolean(minify), sortKeys: sortInput.checked }, { source: "manual" });
    }
    api.register("json", {
      apply(args) {
        window.clearTimeout(formatTimer);
        input.value = args.text;
        indentInput.value = String(args.indent);
        sortInput.checked = args.sortKeys;
        inputSize.textContent = core.formatBytes(core.utf8Size(args.text));
      },
      progress() {
        setStatus(status, "Oblikovanje JSON\u2026", false);
      },
      render(result, args) {
        output.value = result.text;
        outputSize.textContent = core.formatBytes(core.utf8Size(result.text));
        setStatus(status, args.minify ? "JSON je veljaven in uspe\u0161no strnjen." : "JSON je veljaven in uspe\u0161no oblikovan.", false);
      },
      error(error) {
        output.value = "";
        outputSize.textContent = "0 B";
        setStatus(status, localizedError(error), true);
      },
      settled(cancelled) {
        if (cancelled) setStatus(status, "Opravilo je preklicano.", false);
      }
    });
    input.addEventListener("input", function() {
      api.invalidate("json");
      inputSize.textContent = core.formatBytes(core.utf8Size(input.value));
      window.clearTimeout(formatTimer);
      formatTimer = window.setTimeout(function() {
        format(false, true);
      }, 160);
    });
    formatButton.addEventListener("click", function() {
      format(false, false);
    });
    minifyButton.addEventListener("click", function() {
      format(true, false);
    });
    indentInput.addEventListener("change", function() {
      api.invalidate("json");
      format(false, true);
    });
    sortInput.addEventListener("change", function() {
      api.invalidate("json");
      format(false, true);
    });
    clearButton.addEventListener("click", function() {
      window.clearTimeout(formatTimer);
      api.invalidate("json");
      input.value = "";
      output.value = "";
      inputSize.textContent = "0 B";
      outputSize.textContent = "0 B";
      setStatus(status, "Prilepite JSON za oblikovanje.", false);
      input.focus();
    });
  }

  // src/ui/tools/qif.mjs
  var QIF_SETTINGS_STORAGE_KEY = "delavnica.qif.settings.v1";
  function initQifTool() {
    const form = byId("qif-form");
    const fileInput = byId("qif-file");
    const dropZone = byId("qif-drop-zone");
    const fileName = byId("qif-file-name");
    const csvEncoding = byId("qif-csv-encoding");
    const outputEncoding = byId("qif-output-encoding");
    const qifType = byId("qif-type");
    const inputDate = byId("qif-input-date");
    const outputDate = byId("qif-output-date");
    const appendCode = byId("qif-append-code");
    const stopOnErrors = byId("qif-stop-errors");
    const rememberSettings = byId("qif-remember-settings");
    const convertButton = byId("qif-convert");
    const downloadButton = byId("qif-download");
    const shareButton = byId("qif-share");
    const copyButton = byId("qif-copy");
    const clearButton = byId("qif-clear");
    const output = byId("qif-output");
    const outputCount = byId("qif-output-count");
    const outputNote = byId("qif-output-note");
    const status = byId("qif-status");
    const previewLimit = 8e4;
    let selectedFile = null;
    let selectedFileId = null;
    let selectedText = null;
    let artifactName = "";
    let convertedQif = "";
    const qifFileType = "application/x-qif";
    const qifPickerTypes = [{
      description: "Datoteka QIF",
      accept: { "application/x-qif": [".qif"] }
    }];
    const qifSharingAvailable = Boolean(
      shareButton && typeof window.File === "function" && fileOutput.canShare(new File([""], "delavnica.qif", { type: qifFileType }))
    );
    if (shareButton) {
      shareButton.hidden = !qifSharingAvailable;
    }
    function selectHasValue(select, value) {
      return Array.from(select.options).some(function(option) {
        return option.value === value;
      });
    }
    function restoreSettings() {
      try {
        const raw = window.localStorage.getItem(QIF_SETTINGS_STORAGE_KEY);
        if (!raw) {
          return false;
        }
        const saved = JSON.parse(raw);
        if (!saved || typeof saved !== "object") {
          return false;
        }
        if (selectHasValue(csvEncoding, saved.csvEncoding)) {
          csvEncoding.value = saved.csvEncoding;
        }
        if (selectHasValue(outputEncoding, saved.outputEncoding)) {
          outputEncoding.value = saved.outputEncoding;
        }
        if (selectHasValue(qifType, saved.qifType)) {
          qifType.value = saved.qifType;
        }
        if (typeof saved.inputDateFormat === "string" && saved.inputDateFormat.length <= 32) {
          inputDate.value = saved.inputDateFormat;
        }
        if (typeof saved.outputDateFormat === "string" && saved.outputDateFormat.length <= 32) {
          outputDate.value = saved.outputDateFormat;
        }
        appendCode.checked = saved.appendCode === true;
        stopOnErrors.checked = saved.stopOnError === true;
        rememberSettings.checked = true;
        return true;
      } catch (error) {
        return false;
      }
    }
    function persistSettings() {
      if (!rememberSettings.checked) {
        return true;
      }
      try {
        window.localStorage.setItem(QIF_SETTINGS_STORAGE_KEY, JSON.stringify({
          csvEncoding: csvEncoding.value,
          outputEncoding: outputEncoding.value,
          qifType: qifType.value,
          inputDateFormat: inputDate.value,
          outputDateFormat: outputDate.value,
          appendCode: appendCode.checked,
          stopOnError: stopOnErrors.checked
        }));
        return true;
      } catch (error) {
        return false;
      }
    }
    function removeStoredSettings() {
      try {
        window.localStorage.removeItem(QIF_SETTINGS_STORAGE_KEY);
      } catch (error) {
      }
    }
    function resetOutput() {
      artifactName = "";
      convertedQif = "";
      output.value = "";
      outputCount.textContent = "0 TRANSAKCIJ";
      outputNote.textContent = "Pretvorjena ni \u0161e nobena datoteka.";
      downloadButton.disabled = true;
      if (shareButton) {
        shareButton.disabled = true;
      }
      copyButton.disabled = true;
    }
    function displayTextSource(text) {
      byId("qif-source-text")?.remove();
      if (text === null) return;
      const details = document.createElement("details");
      details.id = "qif-source-text";
      const summary = document.createElement("summary");
      summary.textContent = "VHODNO BESEDILO CSV";
      const area = document.createElement("textarea");
      area.className = "code-input";
      area.readOnly = true;
      area.value = text;
      area.setAttribute("aria-label", "Vhodno besedilo CSV");
      details.append(summary, area);
      dropZone.after(details);
    }
    function selectFile(file) {
      if (!file) return;
      api.invalidate("qif");
      try {
        const id = files.add(file, "qif");
        if (selectedFileId && selectedFileId !== id) files.release(selectedFileId);
        selectedFile = file;
        selectedFileId = id;
        selectedText = null;
        displayTextSource(null);
        fileName.textContent = file.name + " \u2014 " + core.formatBytes(file.size);
        resetOutput();
        void convertSelectedFile();
      } catch (error) {
        setStatus(status, localizedError(error), true);
      }
    }
    function convertSelectedFile() {
      if (!selectedFileId && selectedText === null) {
        setStatus(status, "Najprej izberite izvoz CSV banke Sparkasse.", true);
        fileInput.focus();
        return;
      }
      const source = selectedFileId ? { fileId: selectedFileId } : { text: selectedText };
      return api.execute("convert_sparkasse_csv", {
        ...source,
        csvEncoding: csvEncoding.value,
        outputEncoding: outputEncoding.value,
        qifType: qifType.value,
        inputDateFormat: inputDate.value.trim(),
        outputDateFormat: outputDate.value.trim(),
        appendCode: appendCode.checked,
        stopOnError: stopOnErrors.checked
      }, { source: "manual" });
    }
    api.register("qif", {
      apply(args) {
        if (args.fileId) {
          const record = files.get(args.fileId, "qif");
          selectedFile = record.file;
          selectedFileId = record.id;
          selectedText = null;
          fileName.textContent = record.file.name + " \u2014 " + core.formatBytes(record.file.size);
        } else {
          files.clear("qif");
          selectedFile = null;
          selectedFileId = null;
          selectedText = args.text;
          fileInput.value = "";
          fileName.textContent = "Vhodno besedilo \u2014 " + core.formatBytes(core.utf8Size(args.text));
        }
        displayTextSource(selectedText);
        csvEncoding.value = args.csvEncoding;
        outputEncoding.value = args.outputEncoding;
        qifType.value = args.qifType;
        inputDate.value = args.inputDateFormat;
        outputDate.value = args.outputDateFormat;
        appendCode.checked = args.appendCode;
        stopOnErrors.checked = args.stopOnError;
      },
      progress() {
        convertButton.disabled = true;
        resetOutput();
        setStatus(status, "Branje in pretvarjanje podatkov\u2026", false);
      },
      render(result) {
        convertedQif = result.qif;
        artifactName = result.artifact.filename;
        const truncated = convertedQif.length > previewLimit;
        output.value = truncated ? convertedQif.slice(0, previewLimit) + "\n\u2026 PREDOGLED JE SKRAJ\u0160AN \u2026\n" : convertedQif;
        outputCount.textContent = result.count + " TRANSAKCIJ";
        outputNote.textContent = ["Vhodno kodiranje: " + result.inputEncoding + ".", result.warningCount ? "Presko\u010Dene napa\u010Dne vrstice: " + result.warningCount + "." : "Brez opozoril pri raz\u010Dlenjevanju.", truncated ? "Predogled je skraj\u0161an; prenos vsebuje celoten QIF." : "Predogled vsebuje celoten QIF.", ...result.warnings.map((message) => localizedError(new Error(message)))].join(" ");
        downloadButton.disabled = false;
        if (shareButton && qifSharingAvailable) shareButton.disabled = false;
        copyButton.disabled = false;
        setStatus(status, "Pretvorjenih transakcij: " + result.count + (result.warningCount ? ". Opozoril: " + result.warningCount + "." : "."), false);
        showArtifact("qif", result.artifact);
      },
      error(error) {
        resetOutput();
        setStatus(status, localizedError(error), true);
      },
      settled(cancelled) {
        convertButton.disabled = false;
        if (cancelled) setStatus(status, "Opravilo je preklicano.", false);
      }
    });
    function outputFileName() {
      if (artifactName) return artifactName;
      if (!selectedFile) {
        return "sparkasse.qif";
      }
      const withoutExtension = selectedFile.name.replace(/\.[^.]+$/, "");
      return (withoutExtension || "sparkasse") + ".qif";
    }
    function outputBlob() {
      const bytes = core.encodeTextBytes(convertedQif, outputEncoding.value);
      return new Blob([bytes], { type: qifFileType });
    }
    form.addEventListener("submit", function(event) {
      event.preventDefault();
      convertSelectedFile();
    });
    fileInput.addEventListener("change", function() {
      selectFile(fileInput.files && fileInput.files[0]);
    });
    ["dragenter", "dragover"].forEach(function(eventName) {
      dropZone.addEventListener(eventName, function(event) {
        event.preventDefault();
        dropZone.classList.add("is-dragging");
      });
    });
    ["dragleave", "drop"].forEach(function(eventName) {
      dropZone.addEventListener(eventName, function(event) {
        event.preventDefault();
        dropZone.classList.remove("is-dragging");
      });
    });
    dropZone.addEventListener("drop", function(event) {
      selectFile(event.dataTransfer && event.dataTransfer.files[0]);
    });
    [csvEncoding, outputEncoding, qifType, inputDate, outputDate, appendCode, stopOnErrors].forEach(function(control) {
      control.addEventListener("input", function() {
        api.invalidate("qif");
        if ((selectedFile || selectedText !== null) && convertedQif) {
          resetOutput();
          setStatus(status, "Mo\u017Enosti so spremenjene. Znova pretvorite izbrano datoteko.", false);
        }
      });
    });
    [csvEncoding, outputEncoding, qifType, inputDate, outputDate, appendCode, stopOnErrors].forEach(function(control) {
      control.addEventListener("input", function() {
        if (rememberSettings.checked && !persistSettings()) {
          rememberSettings.checked = false;
          setStatus(status, "Brskalnik ni dovolil lokalnega shranjevanja nastavitev.", true);
        }
      });
    });
    rememberSettings.addEventListener("change", function() {
      if (rememberSettings.checked) {
        if (persistSettings()) {
          setStatus(status, "Nastavitve so shranjene samo v tem brskalniku.", false);
        } else {
          rememberSettings.checked = false;
          setStatus(status, "Brskalnik ni dovolil lokalnega shranjevanja nastavitev.", true);
        }
      } else {
        removeStoredSettings();
        setStatus(status, "Shranjene nastavitve so odstranjene iz tega brskalnika.", false);
      }
    });
    downloadButton.addEventListener("click", async function() {
      if (!convertedQif) {
        return;
      }
      try {
        const name = outputFileName();
        const result = await fileOutput.writeOrDownload(outputBlob(), {
          fileName: name,
          types: qifPickerTypes
        });
        if (!result.cancelled) {
          showToast(result.method === "file-system" ? "DATOTEKA QIF JE SHRANJENA" : "DATOTEKA QIF JE PRIPRAVLJENA");
        }
      } catch (error) {
        setStatus(status, "Datoteke QIF ni bilo mogo\u010De shraniti. Poskusite znova.", true);
      }
    });
    shareButton?.addEventListener("click", async function() {
      if (!convertedQif || !qifSharingAvailable) {
        return;
      }
      try {
        const name = outputFileName();
        const file = new File([outputBlob()], name, { type: qifFileType });
        const result = await fileOutput.shareFile(file, { title: name });
        if (!result.cancelled) {
          showToast("DATOTEKA QIF JE DELJENA");
        }
      } catch (error) {
        setStatus(status, "Datoteke QIF ni bilo mogo\u010De deliti. Poskusite znova.", true);
      }
    });
    copyButton.addEventListener("click", async function() {
      try {
        await copyText(convertedQif);
        showToast("QIF JE KOPIRAN V ODLO\u017DI\u0160\u010CE");
      } catch (error) {
        showToast(localizedError(error).toUpperCase());
      }
    });
    clearButton.addEventListener("click", function() {
      api.invalidate("qif");
      files.clear("qif");
      selectedFileId = null;
      selectedText = null;
      displayTextSource(null);
      selectedFile = null;
      fileInput.value = "";
      fileName.textContent = "ali kliknite za izbiro";
      resetOutput();
      setStatus(status, "Za za\u010Detek izberite izvoz CSV banke Sparkasse.", false);
    });
    if (restoreSettings()) {
      setStatus(status, "Shranjene nastavitve so obnovljene iz tega brskalnika.", false);
    }
  }

  // src/ui/tools/xml.mjs
  function initXmlTool() {
    const input = byId("xml-input"), output = byId("xml-output"), indent = byId("xml-indent"), status = byId("xml-status");
    api.register("xml", {
      invalidate() {
        output.value = "";
      },
      apply(args) {
        input.value = args.text;
        indent.value = String(args.indent);
      },
      progress() {
        setStatus(status, "Oblikovanje XML\u2026", false);
      },
      render(result) {
        output.value = result.text;
        setStatus(status, "XML je veljaven in uspe\u0161no oblikovan.", false);
      },
      error(error) {
        output.value = "";
        setStatus(status, localizedError(error), true);
      },
      settled(cancelled) {
        if (cancelled) setStatus(status, "Opravilo je preklicano.", false);
      }
    });
    for (const control of [input, indent]) control.addEventListener("input", () => {
      api.invalidate("xml");
      setStatus(status, "Pritisnite OBLIKUJ za nov izpis.", false);
    });
    byId("xml-format").addEventListener("click", () => void api.execute("format_xml", { text: input.value, indent: indent.value === "tab" ? "tab" : Number(indent.value) }, { source: "manual" }));
    byId("xml-clear").addEventListener("click", () => {
      api.invalidate("xml");
      input.value = "";
      setStatus(status, "Prilepite XML za oblikovanje.", false);
      input.focus();
    });
  }

  // src/ui/tools/jwt-generator.mjs
  function initJwtGenerator() {
    const fields = Object.fromEntries(["algorithm", "secret", "secretEncoding", "issuer", "subject", "audience", "issuedAt", "notBefore", "expiresAt", "customClaims"].map((name) => [name, byId("jwt-generator-" + name)]));
    const output = byId("jwt-generator-output"), header = byId("jwt-generator-header"), payload = byId("jwt-generator-payload"), status = byId("jwt-generator-status");
    function secretHelp() {
      byId("jwt-generator-secret-help").textContent = `Najmanj ${HMAC[fields.algorithm.value].bytes} dekodiranih bajtov. Besedilo se kodira kot UTF-8.`;
    }
    function invalidate() {
      api.invalidate("jwt-generator");
      secretHelp();
      setStatus(status, "Pritisnite USTVARI JWT za nov \u017Eeton.", false);
    }
    api.register("jwt-generator", {
      invalidate() {
        output.value = "";
        header.textContent = "";
        payload.textContent = "";
      },
      apply(args) {
        for (const [name, field] of Object.entries(fields)) field.value = args[name];
        secretHelp();
      },
      progress() {
        setStatus(status, "Podpisovanje \u017Eetona z Web Crypto\u2026", false);
      },
      render(result) {
        output.value = result.token;
        header.textContent = JSON.stringify(result.header, null, 2);
        payload.textContent = JSON.stringify(result.payload, null, 2);
        setStatus(status, "JWT je ustvarjen in podpisan.", false);
      },
      error(error) {
        setStatus(status, localizedError(error), true);
      },
      settled(cancelled) {
        if (cancelled) setStatus(status, "Opravilo je preklicano.", false);
      }
    });
    for (const field of Object.values(fields)) field.addEventListener("input", invalidate);
    byId("jwt-generator-random").addEventListener("click", () => {
      invalidate();
      try {
        fields.secret.value = randomSecret(fields.algorithm.value);
        fields.secretEncoding.value = "base64";
      } catch (error) {
        setStatus(status, localizedError(error), true);
      }
    });
    byId("jwt-generator-now").addEventListener("click", () => {
      invalidate();
      fields.issuedAt.value = localDateTime();
    });
    byId("jwt-generator-hour").addEventListener("click", () => {
      invalidate();
      fields.expiresAt.value = localDateTime(new Date(Date.now() + 36e5));
    });
    byId("jwt-generator-form").addEventListener("submit", (event) => {
      event.preventDefault();
      void api.execute("generate_jwt", Object.fromEntries(Object.entries(fields).map(([name, field]) => [name, field.value])), { source: "manual" });
    });
    byId("jwt-generator-clear").addEventListener("click", () => {
      api.invalidate("jwt-generator");
      byId("jwt-generator-form").reset();
      secretHelp();
      setStatus(status, "Vnesite skrivnost in \u017Eelene zahtevke.", false);
      fields.secret.focus();
    });
    secretHelp();
  }

  // src/ui/tools/image-resizer.mjs
  function initImageResizer() {
    const tool = "image-resizer", input = byId(tool + "-file"), list = byId(tool + "-list"), status = byId(tool + "-status"), downloads = byId(tool + "-downloads");
    const controls = Object.fromEntries(["mode", "maxWidth", "maxHeight", "enlarge", "percentage", "format"].map((name) => [name, byId(tool + "-" + name)]));
    const records = /* @__PURE__ */ new Map();
    let generation = 0, previews = Promise.resolve();
    function modeControls() {
      const fit = controls.mode.value === "fit";
      byId(tool + "-fit").hidden = !fit;
      byId(tool + "-percent").hidden = fit;
      controls.maxWidth.disabled = controls.maxHeight.disabled = controls.enlarge.disabled = !fit;
      controls.percentage.disabled = fit;
    }
    function resetResults() {
      downloads.replaceChildren();
      for (const record of records.values()) {
        record.download.replaceChildren();
        record.state.textContent = record.problem || (record.width ? "Pripravljeno." : "Branje slike\u2026");
      }
    }
    function release(record) {
      if (record.url) URL.revokeObjectURL(record.url);
      record.element.remove();
      files.release(record.id);
      records.delete(record.id);
    }
    function link(artifact) {
      const a = document.createElement("a");
      a.className = "text-link artifact-link";
      a.href = artifact.downloadUrl;
      a.download = artifact.filename;
      a.textContent = "PRENESI " + artifact.filename;
      return a;
    }
    function renderFile(result) {
      const record = records.get(result.fileId);
      if (!record) return;
      record.download.replaceChildren();
      record.state.textContent = result.success ? `${result.width} \xD7 ${result.height} px \xB7 Kon\u010Dano.` : localizedError(result.error);
      if (result.success) record.download.append(link(result.artifact));
    }
    function addFiles(selected) {
      api.invalidate(tool);
      const revision = generation, idle = api.whenIdle(tool);
      const problems = [];
      let rejected = 0;
      for (const file of selected) {
        if (records.size >= IMAGE_LIMITS.files) {
          rejected++;
          continue;
        }
        let id;
        try {
          id = files.add(file, tool);
        } catch (error) {
          problems.push(file.name + ": " + (error.code === "LIMIT_EXCEEDED" ? "Najve\u010D 64 MiB na datoteko in 128 MiB izbranih datotek v zavihku." : localizedError(error)));
          continue;
        }
        if (records.has(id)) continue;
        const element = document.createElement("article");
        element.className = "image-card";
        const img = document.createElement("img");
        img.alt = "";
        img.hidden = true;
        img.width = img.height = 128;
        const title = document.createElement("h2");
        title.textContent = file.name;
        const dimensions = document.createElement("p"), state = document.createElement("p"), download = document.createElement("div");
        state.textContent = "Branje slike\u2026";
        state.setAttribute("role", "status");
        const remove = document.createElement("button");
        remove.className = "button";
        remove.type = "button";
        remove.textContent = "ODSTRANI";
        remove.setAttribute("aria-label", "Odstrani " + file.name);
        const record = { id, element, img, dimensions, state, download };
        remove.addEventListener("click", () => {
          api.invalidate(tool);
          release(record);
          setStatus(status, "Slika je odstranjena.", false);
        });
        element.append(img, title, dimensions, state, download, remove);
        list.append(element);
        records.set(id, record);
        const check = () => {
          if (revision !== generation || records.get(id) !== record) throw Object.assign(new Error("Preklicano."), { code: "CANCELLED" });
        };
        previews = previews.then(async () => {
          await idle;
          try {
            check();
            const preview = await imagePreview(file, check);
            check();
            record.url = URL.createObjectURL(preview.blob);
            record.width = preview.width;
            img.src = record.url;
            img.hidden = false;
            dimensions.textContent = `${preview.width} \xD7 ${preview.height} px`;
            state.textContent = "Pripravljeno.";
            files.update(id, { width: preview.width, height: preview.height, sourceMimeType: preview.mimeType });
          } catch (error) {
            if (error.code !== "CANCELLED" && records.get(id) === record) {
              record.problem = localizedError(error);
              state.textContent = record.problem;
            }
          }
        });
      }
      if (rejected) problems.push(`Najve\u010D 50 slik. Izpu\u0161\u010Denih datotek: ${rejected}.`);
      setStatus(status, problems.length ? problems.join(" ") : "Slike so dodane. Nastavite mere in za\u010Dnite obdelavo.", !!problems.length);
      input.value = "";
    }
    api.register(tool, {
      invalidate: resetResults,
      async apply(args) {
        for (const [name, control] of Object.entries(controls)) {
          if (name === "enlarge") control.checked = args[name];
          else control.value = String(args[name]);
        }
        modeControls();
        await previews;
      },
      progress() {
        setStatus(status, "Zaporedna obdelava slik\u2026", false);
      },
      fileProgress(update) {
        if (update.result) renderFile(update.result);
        else if (records.has(update.fileId)) records.get(update.fileId).state.textContent = "Obdelava\u2026";
      },
      render(result) {
        for (const image of result.images) renderFile(image);
        downloads.replaceChildren();
        if (result.zipArtifact) downloads.append(link(result.zipArtifact));
        setStatus(status, `Uspe\u0161no obdelanih slik: ${result.count}/${result.images.length}.` + (result.warnings.length ? " " + result.warnings.join(" ") : ""), result.count !== result.images.length || !!result.warnings.length);
      },
      error(error) {
        resetResults();
        setStatus(status, localizedError(error), true);
      },
      settled(cancelled) {
        if (cancelled) {
          resetResults();
          setStatus(status, "Opravilo je preklicano.", false);
        }
      }
    });
    input.addEventListener("change", () => addFiles([...input.files]));
    const drop = byId(tool + "-drop");
    drop.addEventListener("dragover", (event) => {
      event.preventDefault();
      drop.classList.add("is-dragging");
    });
    drop.addEventListener("dragleave", () => drop.classList.remove("is-dragging"));
    drop.addEventListener("drop", (event) => {
      event.preventDefault();
      drop.classList.remove("is-dragging");
      addFiles([...event.dataTransfer.files]);
    });
    for (const control of Object.values(controls)) control.addEventListener("input", () => {
      api.invalidate(tool);
      modeControls();
      setStatus(status, "Nastavitve so spremenjene. Ponovite obdelavo.", false);
    });
    byId(tool + "-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const args = { fileIds: [...records.keys()], mode: controls.mode.value, format: controls.format.value, maxWidth: Number(controls.maxWidth.value), maxHeight: Number(controls.maxHeight.value), percentage: Number(controls.percentage.value), enlarge: controls.enlarge.checked };
      void api.execute("resize_images", args, { source: "manual" });
    });
    function clear() {
      generation++;
      api.invalidate(tool);
      for (const record of records.values()) release(record);
      input.value = "";
    }
    byId(tool + "-clear").addEventListener("click", () => {
      clear();
      setStatus(status, "Izberite slike za obdelavo.", false);
      input.focus();
    });
    window.addEventListener("pagehide", (event) => {
      if (!event.persisted) clear();
    });
    modeControls();
  }

  // src/ui/bootstrap.mjs
  function init() {
    initOperations();
    initToolNavigation();
    initRouter();
    initCopyButtons();
    initEmsoTool();
    initVatTool();
    initJwtTool();
    initJsonTool();
    initQifTool();
    initXmlTool();
    initJwtGenerator();
    initImageResizer();
    initKeyboardShortcuts();
    initMobileInfoRail();
    const { playSwipe, playLanding } = initSound();
    initSwipeNavigation(playSwipe);
    initMobileStage(playSwipe);
    initToolFlights(playLanding);
    initLauncherMotion();
    initWorkspaceMotion();
    initLeague();
    initShowtime();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
