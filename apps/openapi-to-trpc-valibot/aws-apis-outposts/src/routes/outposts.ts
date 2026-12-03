import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const outpostsRouter = t.router({
  getOutposts: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('The maximum page size.'),
          ),
          LifeCycleStatusFilter: v.pipe(
            v.array(LifeCycleStatusSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
          AvailabilityZoneFilter: v.pipe(
            v.array(AvailabilityZoneSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
          AvailabilityZoneIdFilter: v.pipe(
            v.array(AvailabilityZoneIdSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
        }),
      ),
    )
    .output(ListOutpostsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutposts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsOutpostId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsOutpostId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostIdInstanceTypes: t.procedure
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
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('The maximum page size.'),
          ),
        ),
      }),
    )
    .output(GetOutpostInstanceTypesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostIdAssets: t.procedure
    .input(
      v.object({
        OutpostId: v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
        HostIdFilter: v.optional(v.array(HostIdSchema)),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('The maximum page size.'),
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
        ),
        StatusFilter: v.optional(v.pipe(v.array(AssetStateSchema), v.minLength(1), v.maxLength(2))),
      }),
    )
    .output(ListAssetsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
