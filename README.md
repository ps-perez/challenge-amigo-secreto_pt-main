# 🎁 Amigo Secreto

Um simples aplicativo web para organizar e sortear um **Amigo Secreto**.  
O usuário digita os nomes, adiciona à lista e depois realiza o sorteio de forma aleatória.

---

## 📂 Estrutura do Projeto

- **index.html** → Estrutura da página, incluindo campos de entrada, botões e áreas para exibir a lista de amigos e o resultado do sorteio.
- **style.css** → Estilos da interface.
- **app.js** → Contém toda a lógica de interação e sorteio (detalhes abaixo).

---

## ⚙️ Funcionalidades (JavaScript - `app.js`)

O código JavaScript é responsável por:

### 1. **Gerenciamento da Lista de Amigos**
- `listaNomes` → Array que armazena todos os nomes adicionados.
- `lista` → Elemento `<ul>` no HTML que exibe a lista atual de amigos.
- `resultado` → Elemento `<ul>` usado para mostrar o nome sorteado.

### 2. **Funções Principais**

#### `adicionarAmigo()`
- Obtém o valor digitado no campo `#amigo`.
- Verifica se o campo está vazio.  
  - Caso esteja, exibe um `alert` pedindo para inserir um nome.
  - Caso contrário:
    - Cria um elemento `<li>` com o nome.
    - Adiciona esse `<li>` na lista de amigos (`#listaAmigos`).
    - Salva o nome no array `listaNomes`.
- Chama `limparCampo()` para limpar o input.

#### `limparCampo()`
- Reseta o campo de entrada de texto (`input`) para vazio.

#### `sortearAmigo()`
- Verifica se existem nomes na lista:
  - Se não houver, mostra um `alert` pedindo para inserir nomes.
  - Se houver:
    - Gera um índice aleatório com `Math.random()`.
    - Obtém o nome sorteado usando esse índice no array `listaNomes`.
    - Mostra o resultado no elemento `#resultado`.

---

## 🖥️ Como Usar
1. Abra o arquivo `index.html` no navegador.
2. Digite um nome no campo e clique em **"Adicionar"**.
3. Repita para todos os participantes.
4. Clique no botão **"Sortear amigo"** para ver o nome sorteado.

---

## 📌 Tecnologias Utilizadas
- **HTML5**
- **CSS3**
- **JavaScript** 

---

## 🚀 Possíveis Melhorias
- Permitir sorteio de pares sem repetição.
- Adicionar botão para remover nomes da lista.
- Exibir todos os nomes sorteados com histórico.
- Melhorar layout com feedback visual.

---