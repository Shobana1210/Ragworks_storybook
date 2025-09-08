# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

---

## Project Workflow

The following flowchart explains the complete process of setting up and managing the Storybook environment for this project:

![Project Flowchart](./my-ui-library/public/flowchart.png)

**Description:**  
1. Initialize Storybook with React, TypeScript, and Vite.  
2. Define component structure (Button, Input, Modal, Card, Header).  
3. Add props validation, TypeScript interfaces, and accessibility features.  
4. Create stories for each component with variants.  
5. Perform UI documentation, interactive testing, and responsive checks.  
6. Run unit tests for props, events, and rendering.  
7. Deploy Storybook UI (e.g., GitHub Pages).  

---

## 📸 Storybook Output

Below is the published Storybook UI showing the available components and their stories:

![Storybook Output](./my-ui-library/public/output.png)

**Description:**  
- **Button** → 6 stories  
- **Card** → 3 stories  
- **Header** → 3 stories  
- **Input** → 1 story  
- **Modal** → 1 story  

Each component is indexed, versioned, and deployed, making it easy to test and share UI changes.

---

## ⚙️ Expanding the ESLint configuration
(keep your existing ESLint section here…)
