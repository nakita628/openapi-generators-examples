import { os } from '@orpc/server'

export const postAddressesPlacesAutocomplete = os
  .route({
    method: 'POST',
    path: '/addresses/places_autocomplete',
    tags: ['Adresses'],
    summary: 'Get autocomplete places',
    description:
      'For searching places just send the following attributes :\n\n- **longitude** (optional, float) : The location longitude for the seach\n\n- **latitude** (optional, float) : The location latitude for the seach\n\n- **search** (required, string) : The search text (most than 3 char)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddressesPlacesDetails = os
  .route({
    method: 'POST',
    path: '/addresses/places_details',
    tags: ['Adresses'],
    summary: 'Get autocomplete places details',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
