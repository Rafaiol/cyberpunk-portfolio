---
name: react-spline
description: Integration, manipulation, and optimization of 3D Spline scenes in React applications. Use when adding interactive 3D elements, character animations, or procedural 3D models using @splinetool/react-spline.
---

# React Spline

## Overview

This skill provides expert guidance for integrating interactive 3D scenes created in Spline into React and Next.js applications. It covers installation, basic embedding, object manipulation via the runtime API, and performance optimization.

## Quick Start

### 1. Installation
```bash
npm install @splinetool/react-spline @splinetool/runtime
```

### 2. Basic Scene Embedding
Export your scene from Spline (Export > Code > React) to get the `.splinecode` URL.

```tsx
import Spline from '@splinetool/react-spline';

export default function HeroScene() {
  return (
    <Spline scene="https://prod.spline.design/your-scene-id/scene.splinecode" />
  );
}
```

## Tasks & Capabilities

### 1. Interacting with 3D Objects
Use the `onLoad` prop to access the Spline `Application` instance. This allows you to find and manipulate objects by name or ID.

```tsx
import { useRef } from 'react';
import Spline from '@splinetool/react-spline';
import { Application } from '@splinetool/runtime';

export default function InteractiveRobot() {
  const splineRef = useRef<Application | null>(null);

  function handleLoad(spline: Application) {
    splineRef.current = spline;
    // Find an object named 'Robot_Head'
    const head = spline.findObjectByName('Robot_Head');
    if (head) {
      head.rotation.y = Math.PI / 4;
    }
  }

  return <Spline scene="..." onLoad={handleLoad} />;
}
```

### 2. Handling Events
Listen to events triggered within the 3D scene (clicks, hovers).

```tsx
function onSplineMouseDown(e) {
  if (e.target.name === 'Button') {
    console.log('3D Button clicked!');
  }
}

<Spline 
  scene="..." 
  onMouseDown={onSplineMouseDown} 
/>
```

### 3. Next.js Integration (App Router)
Use the `/next` entry point for optimized loading with blurred placeholders.

```tsx
import Spline from '@splinetool/react-spline/next';

export default function Page() {
  return <Spline scene="..." />;
}
```

### 4. Performance & Optimization
- **Lazy Loading:** Wrap with `Suspense` for better initial page load.
- **Local Hosting:** If CORS issues occur, download the `.splinecode` file and host it in your `public/` folder.
- **Resource Management:** Dispose of the Spline instance if manually creating multiple apps.

## References

For detailed API methods and event types, refer to:
- [API Reference](references/api.md)
- [Event Documentation](references/events.md)
