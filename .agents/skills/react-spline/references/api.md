# Spline Runtime API Reference

The `Application` class (retrieved via `onLoad`) is the main entry point for interacting with the Spline scene.

## Common Methods

- `findObjectByName(name: string)`: Returns the object with the given name.
- `findObjectById(id: string)`: Returns the object with the given ID.
- `emitEvent(eventName: string, objectName: string)`: Triggers a Spline event (like 'mouseDown') for a specific object.
- `setSize(width: number, height: number)`: Manually resize the Spline canvas.
- `setBackgroundColor(color: string)`: Changes the scene background color.
- `setZoom(zoom: number)`: Adjusts camera zoom.

## Object Manipulation

Objects returned by `findObjectByName` have the following properties:

- `position`: `{ x, y, z }`
- `rotation`: `{ x, y, z }` (in radians)
- `scale`: `{ x, y, z }`
- `visible`: `boolean`

Example:
```tsx
const obj = spline.findObjectByName('Cube');
if (obj) {
  obj.position.x += 10;
  obj.rotation.y = Math.PI;
}
```

## Application Lifecycle
- `dispose()`: Properly cleans up the Spline instance and its listeners.
