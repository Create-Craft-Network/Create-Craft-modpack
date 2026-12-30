// 2026-12-18 owner: remove TFMG's vertical brass pipe recipe (plate/ingot/plate in a column).
// The horizontal one (tfmg:brass_pipe, plate ingot plate in a row) stays.
ServerEvents.recipes(event => {
  event.remove({ id: 'tfmg:brass_pipe_vertical' })
})
