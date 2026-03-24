# Spline Events Reference

The `@splinetool/react-spline` component provides props for common user interaction events triggered within the Spline canvas.

## React Props for Events

- `onMouseDown(e: SplineEvent)`
- `onMouseUp(e: SplineEvent)`
- `onMouseHover(e: SplineEvent)`
- `onKeyDown(e: SplineEvent)`
- `onKeyUp(e: SplineEvent)`
- `onStart(e: SplineEvent)`
- `onLookAt(e: SplineEvent)`
- `onFollow(e: SplineEvent)`

## Event Object Structure

The event object (`e`) typically includes:

- `target`: The 3D object that triggered the event.
  - `target.name`: The name of the object in Spline.
  - `target.id`: The ID of the object.
- `originalEvent`: The native browser event (if applicable).

Example:
```tsx
<Spline 
  scene="..." 
  onMouseDown={(e) => {
    if (e.target.name === 'MyButton') {
       // logic here
    }
  }} 
/>
```

## Global Events
For scene-wide events or animations that start after the scene is loaded, you can use `onStart` or `onLoad`.
