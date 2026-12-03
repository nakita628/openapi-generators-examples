import { os } from '@orpc/server'
import * as v from 'valibot'
import { DealerSchema } from '../components'

export const getDealerCarUkId = os
  .route({
    method: 'GET',
    path: '/dealer/car/uk/{id}',
    tags: ['Dealer API'],
    summary: 'Dealer by id',
    description: "Get a particular dealer's information by its id",
    successDescription: 'Dealer for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      provider: v.optional(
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
  .output(DealerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealerCarId = os
  .route({
    method: 'GET',
    path: '/dealer/car/{id}',
    tags: ['Dealer API'],
    summary: 'Dealer by id',
    description: "Get a particular dealer's information by its id",
    successDescription: 'Dealer for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      provider: v.optional(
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
  .output(DealerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealerHeavyEquipmentId = os
  .route({
    method: 'GET',
    path: '/dealer/heavy-equipment/{id}',
    tags: ['Dealer API'],
    summary: 'Dealer by id',
    description: "Get a particular dealer's information by its id",
    successDescription: 'Dealer for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      provider: v.optional(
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
  .output(DealerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealerMotorcycleId = os
  .route({
    method: 'GET',
    path: '/dealer/motorcycle/{id}',
    tags: ['Dealer API'],
    summary: 'Dealer by id',
    description: "Get a particular dealer's information by its id",
    successDescription: 'Dealer for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      provider: v.optional(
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
  .output(DealerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealerRvId = os
  .route({
    method: 'GET',
    path: '/dealer/rv/{id}',
    tags: ['Dealer API'],
    summary: 'Dealer by id',
    description: "Get a particular dealer's information by its id",
    successDescription: 'Dealer for the given id',
  })
  .input(
    v.object({
      id: v.string(),
      api_key: v.optional(v.string()),
      provider: v.optional(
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
  .output(DealerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
