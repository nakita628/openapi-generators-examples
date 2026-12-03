import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string(),
      api_key: z.string().exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.string(),
      api_key: z.string().exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.string(),
      api_key: z.string().exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.string(),
      api_key: z.string().exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.string(),
      api_key: z.string().exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(DealerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
