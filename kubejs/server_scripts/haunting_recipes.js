// Create haunting (fan through soul fire): charcoal -> coal
ServerEvents.recipes(event => {
  event.custom({
    type: 'create:haunting',
    ingredients: [{ item: 'minecraft:charcoal' }],
    results: [{ id: 'minecraft:coal' }]
  }).id('kubejs:haunting/charcoal_to_coal')
})
