import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  HeavyEquipmentsListingSchema,
  ListingExtraAttributesSchema,
  ListingMediaSchema,
  ListingSchema,
  MotorcycleListingSchema,
  RVListingSchema,
} from '../components'

export const getListingCarAuctionId = os
  .route({
    method: 'GET',
    path: '/listing/car/auction/{id}',
    tags: ['Car Search'],
    summary: 'Listing by id',
    description: 'Get a particular auction listing by its id',
    successDescription: 'Listing for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      append_api_key: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_relevant_links: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarAuctionIdExtra = os
  .route({
    method: 'GET',
    path: '/listing/car/auction/{id}/extra',
    tags: ['Car Search'],
    summary: 'Long text Listings attributes for Listing with the given id',
    description: 'Get listing options, features, seller comments',
    successDescription: 'ListingAttributes for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingExtraAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarAuctionIdMedia = os
  .route({
    method: 'GET',
    path: '/listing/car/auction/{id}/media',
    tags: ['Car Search'],
    summary: 'Listing media by id',
    description: 'Get listing media (photo, photos) by id',
    successDescription: 'ListingMedia for the given listing id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      append_api_key: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ListingMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarFsboId = os
  .route({
    method: 'GET',
    path: '/listing/car/fsbo/{id}',
    tags: ['Car Search'],
    summary: 'Listing by id',
    description: 'Get a particular private party listing by its id',
    successDescription: 'Listing for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      append_api_key: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_relevant_links: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarFsboIdExtra = os
  .route({
    method: 'GET',
    path: '/listing/car/fsbo/{id}/extra',
    tags: ['Car Search'],
    summary: 'Long text Listings attributes for Listing with the given id',
    description: 'Get listing options, features, seller comments',
    successDescription: 'ListingAttributes for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingExtraAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarFsboIdMedia = os
  .route({
    method: 'GET',
    path: '/listing/car/fsbo/{id}/media',
    tags: ['Car Search'],
    summary: 'Listing media by id',
    description: 'Get listing media (photo, photos) by id',
    successDescription: 'ListingMedia for the given listing id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      append_api_key: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ListingMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarUkId = os
  .route({
    method: 'GET',
    path: '/listing/car/uk/{id}',
    tags: ['Car Search'],
    summary: 'Listing by id',
    description: 'Get a particular dealer listing by its id',
    successDescription: 'Listing for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      append_api_key: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarUkIdExtra = os
  .route({
    method: 'GET',
    path: '/listing/car/uk/{id}/extra',
    tags: ['Car Search'],
    summary: 'Long text Listings attributes for Listing with the given id',
    description: 'Get listing options, features, seller comments',
    successDescription: 'ListingAttributes for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingExtraAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarUkIdMedia = os
  .route({
    method: 'GET',
    path: '/listing/car/uk/{id}/media',
    tags: ['Car Search'],
    summary: 'Listing media by id',
    description: 'Get listing media (photo, photos) by id',
    successDescription: 'ListingMedia for the given listing id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      append_api_key: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ListingMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarId = os
  .route({
    method: 'GET',
    path: '/listing/car/{id}',
    tags: ['Car Search'],
    summary: 'Listing by id',
    description: 'Get a particular dealer listing by its id',
    successDescription: 'Listing for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      append_api_key: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_relevant_links: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarIdExtra = os
  .route({
    method: 'GET',
    path: '/listing/car/{id}/extra',
    tags: ['Car Search'],
    summary: 'Long text Listings attributes for Listing with the given id',
    description: 'Get listing options, features, seller comments',
    successDescription: 'ListingAttributes for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingExtraAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingCarIdMedia = os
  .route({
    method: 'GET',
    path: '/listing/car/{id}/media',
    tags: ['Car Search'],
    summary: 'Listing media by id',
    description: 'Get listing media (photo, photos) by id',
    successDescription: 'ListingMedia for the given listing id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      append_api_key: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ListingMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingHeavyEquipmentId = os
  .route({
    method: 'GET',
    path: '/listing/heavy-equipment/{id}',
    tags: ['Heavy Equipment Search'],
    summary: 'Heavy equipment listing by id',
    description: 'Get a particular Heavy equipment listing by its id',
    successDescription: 'Heavy equipment listing for the given id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(HeavyEquipmentsListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingHeavyEquipmentIdExtra = os
  .route({
    method: 'GET',
    path: '/listing/heavy-equipment/{id}/extra',
    tags: ['Heavy Equipment Search'],
    summary: 'Long text Heavy equipment Listings attributes for Listing with the given id',
    description: 'Get Heavy equipment listing options, features, seller comments',
    successDescription: 'Heavy equipment ListingAttributes for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingExtraAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingHeavyEquipmentIdMedia = os
  .route({
    method: 'GET',
    path: '/listing/heavy-equipment/{id}/media',
    tags: ['Heavy Equipment Search'],
    summary: 'Listing media by id',
    description: 'Get listing media (photo, photos) by id',
    successDescription: 'Listing Media for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingMotorcycleId = os
  .route({
    method: 'GET',
    path: '/listing/motorcycle/{id}',
    tags: ['Motorcycle Search'],
    summary: 'Motorcycle listing by id',
    description: 'Get a particular Motorcycle listing by its id',
    successDescription: 'Motorcycle listing for the given id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(MotorcycleListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingMotorcycleIdExtra = os
  .route({
    method: 'GET',
    path: '/listing/motorcycle/{id}/extra',
    tags: ['Motorcycle Search'],
    summary: 'Long text Motorcycle Listings attributes for Listing with the given id',
    description: 'Get Motorcycle listing options, features, seller comments',
    successDescription: 'Motorcycle ListingAttributes for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingExtraAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingMotorcycleIdMedia = os
  .route({
    method: 'GET',
    path: '/listing/motorcycle/{id}/media',
    tags: ['Motorcycle Search'],
    summary: 'Motorcycle listing media by id',
    description: 'Get Motorcycle listing media (photo, photos) by id',
    successDescription: 'Motorcycle listing media for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingRvUkId = os
  .route({
    method: 'GET',
    path: '/listing/rv/uk/{id}',
    tags: ['RV Search'],
    summary: 'RV listing by id',
    description: 'Get a particular RV listing by its id',
    successDescription: 'RV listing for the given id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(RVListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingRvUkIdExtra = os
  .route({
    method: 'GET',
    path: '/listing/rv/uk/{id}/extra',
    tags: ['RV Search'],
    summary: 'Long text RV Listings attributes for Listing with the given id',
    description: 'Get RV listing options, features, seller comments',
    successDescription: 'RV ListingAttributes for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingExtraAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingRvUkIdMedia = os
  .route({
    method: 'GET',
    path: '/listing/rv/uk/{id}/media',
    tags: ['RV Search'],
    summary: 'Listing media by id',
    description: 'Get listing media (photo, photos) by id',
    successDescription: 'Listing Media for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingRvId = os
  .route({
    method: 'GET',
    path: '/listing/rv/{id}',
    tags: ['RV Search'],
    summary: 'RV listing by id',
    description: 'Get a particular RV listing by its id',
    successDescription: 'RV listing for the given id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(RVListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingRvIdExtra = os
  .route({
    method: 'GET',
    path: '/listing/rv/{id}/extra',
    tags: ['RV Search'],
    summary: 'Long text RV Listings attributes for Listing with the given id',
    description: 'Get RV listing options, features, seller comments',
    successDescription: 'RV ListingAttributes for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingExtraAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingRvIdMedia = os
  .route({
    method: 'GET',
    path: '/listing/rv/{id}/media',
    tags: ['RV Search'],
    summary: 'Listing media by id',
    description: 'Get listing media (photo, photos) by id',
    successDescription: 'Listing Media for the given listing id',
  })
  .input(v.object({ id: v.string(), api_key: v.optional(v.string()) }))
  .output(ListingMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
