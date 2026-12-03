import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(\d+)##(\S+)$/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The pagination token.'),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('The maximum page size.'),
        ),
      ),
      LifeCycleStatusFilter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LifeCycleStatusSchema),
          v.minLength(1),
          v.maxLength(5),
        ),
      ),
      AvailabilityZoneFilter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AvailabilityZoneSchema),
          v.minLength(1),
          v.maxLength(5),
        ),
      ),
      AvailabilityZoneIdFilter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AvailabilityZoneIdSchema),
          v.minLength(1),
          v.maxLength(5),
        ),
      ),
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
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the Outpost.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S ]*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('The description of the Outpost.'),
        ),
      ),
      SiteId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The ID of the site.'),
      ),
      AvailabilityZone: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          v.description('The Availability Zone.'),
        ),
      ),
      AvailabilityZoneId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The ID of the Availability Zone.'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags to apply to the Outpost.'),
        ),
      ),
      SupportedHardwareType: v.optional(
        v.pipe(
          v.picklist(['RACK', 'SERVER']),
          v.description(' The type of hardware for this Outpost. '),
        ),
      ),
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
    v.object({
      OutpostId: v.pipe(
        v.string(),
        v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
        v.minCodePoints(1),
        v.maxCodePoints(180),
      ),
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
    v.object({
      OutpostId: v.pipe(
        v.string(),
        v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
        v.minCodePoints(1),
        v.maxCodePoints(180),
      ),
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
    v.object({
      OutpostId: v.pipe(
        v.string(),
        v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
        v.minCodePoints(1),
        v.maxCodePoints(180),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the Outpost.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S ]*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('The description of the Outpost.'),
        ),
      ),
      SupportedHardwareType: v.optional(
        v.pipe(
          v.picklist(['RACK', 'SERVER']),
          v.description(' The type of hardware for this Outpost. '),
        ),
      ),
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
    v.object({
      OutpostId: v.pipe(
        v.string(),
        v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
        v.minCodePoints(1),
        v.maxCodePoints(180),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(\d+)##(\S+)$/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The pagination token.'),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('The maximum page size.'),
        ),
      ),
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
    v.object({
      OutpostId: v.pipe(
        v.string(),
        v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
        v.minCodePoints(1),
        v.maxCodePoints(180),
      ),
      HostIdFilter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(HostIdSchema),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('The maximum page size.'),
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(\d+)##(\S+)$/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The pagination token.'),
        ),
      ),
      StatusFilter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AssetStateSchema),
          v.minLength(1),
          v.maxLength(2),
        ),
      ),
    }),
  )
  .output(ListAssetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
