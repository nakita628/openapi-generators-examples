import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssetStateSchema,
  AvailabilityZoneIdSchema,
  AvailabilityZoneSchema,
  CreateOutpostOutputSchema,
  DeleteOutpostOutputSchema,
  GetOutpostInstanceTypesOutputSchema,
  GetOutpostOutputSchema,
  HostIdSchema,
  LifeCycleStatusSchema,
  ListAssetsOutputSchema,
  ListOutpostsOutputSchema,
  TagValueSchema,
  UpdateOutpostOutputSchema,
} from '../components'

export const getOutposts = os
  .route({
    method: 'GET',
    path: '/outposts',
    description:
      '<p>Lists the Outposts for your Amazon Web Services account.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z
        .string()
        .regex(/^(\d+)##(\S+)$/)
        .min(1)
        .max(2048)
        .meta({ description: 'The pagination token.' })
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'The maximum page size.' })
        .exactOptional(),
      LifeCycleStatusFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LifeCycleStatusSchema).min(1).max(5),
        )
        .exactOptional(),
      AvailabilityZoneFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AvailabilityZoneSchema).min(1).max(5),
        )
        .exactOptional(),
      AvailabilityZoneIdFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AvailabilityZoneIdSchema).min(1).max(5),
        )
        .exactOptional(),
    }),
  )
  .output(ListOutpostsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOutposts = os
  .route({
    method: 'POST',
    path: '/outposts',
    description:
      '<p>Creates an Outpost.</p> <p>You can specify either an Availability one or an AZ ID.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[\S ]+$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the Outpost.' }),
      Description: z
        .string()
        .regex(/^[\S ]*$/)
        .min(0)
        .max(1000)
        .meta({ description: 'The description of the Outpost.' })
        .exactOptional(),
      SiteId: z
        .string()
        .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
        .min(1)
        .max(255)
        .meta({ description: 'The ID of the site.' }),
      AvailabilityZone: z
        .string()
        .regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
        .min(1)
        .max(1000)
        .meta({ description: 'The Availability Zone.' })
        .exactOptional(),
      AvailabilityZoneId: z
        .string()
        .regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
        .min(1)
        .max(255)
        .meta({ description: 'The ID of the Availability Zone.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags to apply to the Outpost.' })
        .exactOptional(),
      SupportedHardwareType: z
        .enum(['RACK', 'SERVER'])
        .meta({ description: ' The type of hardware for this Outpost. ' })
        .exactOptional(),
    }),
  )
  .output(CreateOutpostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsOutpostId = os
  .route({
    method: 'GET',
    path: '/outposts/{OutpostId}',
    description: 'Gets information about the specified Outpost.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OutpostId: z
        .string()
        .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .min(1)
        .max(180),
    }),
  )
  .output(GetOutpostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOutpostsOutpostId = os
  .route({
    method: 'DELETE',
    path: '/outposts/{OutpostId}',
    description: 'Deletes the specified Outpost.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OutpostId: z
        .string()
        .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .min(1)
        .max(180),
    }),
  )
  .output(DeleteOutpostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutpostsOutpostId = os
  .route({
    method: 'PATCH',
    path: '/outposts/{OutpostId}',
    description: ' Updates an Outpost. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OutpostId: z
        .string()
        .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .min(1)
        .max(180),
      Name: z
        .string()
        .regex(/^[\S ]+$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the Outpost.' })
        .exactOptional(),
      Description: z
        .string()
        .regex(/^[\S ]*$/)
        .min(0)
        .max(1000)
        .meta({ description: 'The description of the Outpost.' })
        .exactOptional(),
      SupportedHardwareType: z
        .enum(['RACK', 'SERVER'])
        .meta({ description: ' The type of hardware for this Outpost. ' })
        .exactOptional(),
    }),
  )
  .output(UpdateOutpostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsOutpostIdInstanceTypes = os
  .route({
    method: 'GET',
    path: '/outposts/{OutpostId}/instanceTypes',
    description: 'Gets the instance types for the specified Outpost.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OutpostId: z
        .string()
        .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .min(1)
        .max(180),
      NextToken: z
        .string()
        .regex(/^(\d+)##(\S+)$/)
        .min(1)
        .max(2048)
        .meta({ description: 'The pagination token.' })
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'The maximum page size.' })
        .exactOptional(),
    }),
  )
  .output(GetOutpostInstanceTypesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsOutpostIdAssets = os
  .route({
    method: 'GET',
    path: '/outposts/{OutpostId}/assets',
    description:
      '<p>Lists the hardware assets for the specified Outpost.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OutpostId: z
        .string()
        .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .min(1)
        .max(180),
      HostIdFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(HostIdSchema),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'The maximum page size.' })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/^(\d+)##(\S+)$/)
        .min(1)
        .max(2048)
        .meta({ description: 'The pagination token.' })
        .exactOptional(),
      StatusFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AssetStateSchema).min(1).max(2),
        )
        .exactOptional(),
    }),
  )
  .output(ListAssetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
