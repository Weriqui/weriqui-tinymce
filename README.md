# TinyMCE Wrapper Library

Uma biblioteca wrapper para facilitar a integração do TinyMCE em seus projetos.

## 📦 Instalação

### Via NPM
```bash
npm install @seu-usuario/tinymce-wrapper
```

### Via Yarn
```bash
yarn add @seu-usuario/tinymce-wrapper
```

### Via PNPM
```bash
pnpm add @seu-usuario/tinymce-wrapper
```

## 🌐 Uso via CDN

Você pode usar esta biblioteca diretamente via CDN sem precisar instalar:

### Unpkg
```html
<script src="https://unpkg.com/@seu-usuario/tinymce-wrapper@latest/dist/index.js"></script>
```

### jsDelivr
```html
<script src="https://cdn.jsdelivr.net/npm/@seu-usuario/tinymce-wrapper@latest/dist/index.js"></script>
```

### Exemplo completo com CDN
```html
<!DOCTYPE html>
<html>
<head>
    <title>TinyMCE via CDN</title>
</head>
<body>
    <textarea id="editor"></textarea>
    
    <script src="https://cdn.jsdelivr.net/npm/@seu-usuario/tinymce-wrapper@latest/dist/index.js"></script>
    <script>
        // TinyMCE estará disponível globalmente
        tinymce.init({
            selector: '#editor',
            plugins: 'advlist autolink lists link image',
            toolbar: 'undo redo | bold italic | alignleft aligncenter alignright'
        });
    </script>
</body>
</html>
```

## 🚀 Uso

### Import ES6
```javascript
import { initTinyMCE, getEditor, removeEditor } from '@seu-usuario/tinymce-wrapper';

// Inicializar com configuração padrão
initTinyMCE({
  selector: '#mytextarea',
  height: 500
});

// Obter instância do editor
const editor = getEditor('mytextarea');

// Remover editor
removeEditor('mytextarea');
```

### CommonJS (require)
```javascript
const TinyMCE = require('@seu-usuario/tinymce-wrapper');

TinyMCE.initTinyMCE({
  selector: '#mytextarea',
  height: 500
});
```

### Uso direto do TinyMCE
```javascript
import { tinymce } from '@seu-usuario/tinymce-wrapper';

tinymce.init({
  selector: '#mytextarea',
  plugins: ['advlist', 'autolink', 'lists', 'link'],
  toolbar: 'undo redo | bold italic'
});
```

## 📚 API

### `initTinyMCE(config)`
Inicializa o TinyMCE com configuração personalizada.

**Parâmetros:**
- `config` (Object): Objeto de configuração do TinyMCE

**Retorna:** Promise que resolve quando o editor é inicializado

### `getEditor(id)`
Obtém uma instância do editor pelo ID.

**Parâmetros:**
- `id` (String): ID do editor

**Retorna:** Instância do editor TinyMCE

### `removeEditor(id)`
Remove uma instância do editor.

**Parâmetros:**
- `id` (String): ID do editor a ser removido

## 📄 Licença

MIT

## 🔗 Links Úteis

- [Documentação do TinyMCE](https://www.tiny.cloud/docs/)
- [GitHub Repository](https://github.com/seu-usuario/seu-repositorio)
- [NPM Package](https://www.npmjs.com/package/@seu-usuario/tinymce-wrapper)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.
