### Explain Vue.js reactivity and common issues when tracking changes.

Vue.js use reactivity to automaticly update UI when state changes making the UI is state driven.

**Common Issues:**
- Mutating a reactive value inside an effect where the reactive value is the effect dependencies can cause recursive update.
- Reactive value return a proxy instead the original object, so we need to aware.
- Watching a wrong source, if you need to watch a nested value make sure to watch the nested value instead the root.
- Using side effect to derived a value when a state change can cause performance issue, use computed for value derived from state.

### Describe data flow between components in a Vue.js app

- **Props** Passing data from parents to child via props.
- **Event** Child emit events to send data to parent.
- **Shared State** A shared state store that can be accessed by any component on any hierarchy.
- **Provide/Inject** Passing data to descendants without props drilling.
- **v-model** Two way binding between parent and child.

### List the most common cause of memory leaks in Vue.js apps and how they can be solved.

- **Event Listener** Make sure to cleanup any event listener when its not needed anymore (i.e when component unmounted).
- **Avoid Global State** If something is not needed to be global don't store it in the global state, keep state scoped.
- **Unused Object/Refrence** when object is not used anymore make sure to clean it.

### What have you used for state management
- Redux.
- Zustand.
- Xstate.

### What’s the difference between pre-rendering and server side rendering?

Pre-rendering is happen at build time while SSR is happen at request time.