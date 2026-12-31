# STREET RACING BRASIL – OPEN WORLD
## Protótipo jogável 1.0 — atualização Gol G4 (Fase 1)

Este repositório contém um protótipo 3D jogável em navegador, ambientado em uma Brasília estilizada. Inclui direção livre, veículo controlável, câmeras chase/capô/cockpit, controles touch, uma corrida de checkpoints, persistência local básica e estrutura PWA.

### Requisitos
- Node.js 20+
- npm

### Executar
```bash
npm install
npm run dev
```
Abra o endereço local informado pelo Vite. Para gerar a versão de produção:
```bash
npm run build
npm run preview
```

### Instalação PWA e offline
A aplicação registra `public/sw.js` e inclui `manifest.webmanifest`. Para instalação e Service Worker, use `localhost` ou hospede em HTTPS. Abra uma vez online para baixar o shell da aplicação. A disponibilidade offline dos módulos empacotados depende de concluir o primeiro carregamento e o cache do navegador.

### Controles
- W/A/S/D ou setas: acelerar, frear e esterçar.
- Espaço: freio.
- C: alternar câmera.
- Celular: botões na tela.

### Limites desta entrega
Esta é uma **Fase 1 prototípica**, não o jogo completo descrito no documento. O cenário é uma área jogável inspirada no Eixo Monumental, não o mapa nacional. Foram adicionadas texturas procedurais de asfalto, grama, concreto e fachadas, além de detalhes visuais ao hatch. O veículo agora é um modelo procedural low-poly inspirado nas proporções do Volkswagen Gol G4, com carroceria chanfrada, cabine envidraçada, retrovisores, maçanetas, rodas com cubos e rotação visual. O áudio inclui motor sintetizado com resposta à aceleração e ruído sintetizado de pneus (não são gravações reais nem um modelo 3D licenciado/fotogramétrico). A física de movimento é arcade e a biblioteca Rapier está inicializada como base de integração; ainda não há suspensão/rodas simuladas nem colisões completas. A corrida usa checkpoints, sem adversários de IA. A persistência é um save local mínimo via `localStorage`, ainda não IndexedDB nem backup. Não há frota, garagem, economia persistente completa, clima, polícia ou áudio avançado.

### Próximas etapas sugeridas
1. Trocar o controlador arcade por chassis/rodas com Rapier.
2. Implementar IndexedDB versionado e exportação/importação.
3. Criar garagem/concessionária e dados de veículos.
4. Adicionar IA, tráfego e eventos.
5. Construir streaming de regiões e pacotes offline por cidade.


**Nota sobre o veículo:** o Gol G4 desta atualização é uma aproximação 3D procedural inspirada no desenho do modelo. Não é um modelo oficial de fabricante, nem uma malha real escaneada/licenciada. Para fidelidade de produção, substituir por um arquivo 3D GLB/GLTF com licença adequada.
