Events.on(ContentInitEvent, e => { 
    const water = 66;
    // use `66` units of water.
    Blocks.landingPad.consumeLiquidAmount = water;
    // start landing with `66` units of water.
    Blocks.landingPad.findConsumer(c => c instanceof ConsumeLiquid).amount = water;
});
