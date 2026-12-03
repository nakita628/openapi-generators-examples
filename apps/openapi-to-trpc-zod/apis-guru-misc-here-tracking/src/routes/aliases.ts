import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliasesV2: t.procedure
    .input(
      z.object({
        type: z.string().min(1).max(50).exactOptional(),
        externalId: z.string().min(1).max(50).exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        after: z.number().min(0).exactOptional(),
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            count: z
              .int()
              .min(0)
              .max(100)
              .default(100)
              .meta({ description: 'The number of items in the response.' })
              .exactOptional(),
            pageToken: z
              .string()
              .meta({
                description: 'A token that can be used to retrieve the next page of the response.',
              })
              .exactOptional(),
          }),
          z.object({
            data: z
              .array(
                z.object({
                  aliases: z
                    .object({})
                    .meta({
                      description:
                        'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
                    }),
                  trackingId: z.string(),
                }),
              )
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            {
              data: [
                {
                  aliases: {
                    cargoId: ['123-456'],
                    engines: [
                      'de7a0e9a-2e86-11e8-b20f-6c400892e894',
                      'dfee3968-2e86-11e8-b4e0-6c400892e894',
                    ],
                  },
                  trackingId: 'HERE-c47c0d1d-89fd-4961-b341-3eb109f58d19',
                },
                {
                  aliases: { engines: ['5219bfc6-9779-4901-922a-e53a7c01037e'] },
                  trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                },
              ],
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2TrackingId: t.procedure
    .input(
      z.object({
        type: z.string().min(1).max(50),
        externalId: z.string().min(1).max(50),
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          appId: z
            .string()
            .min(8)
            .meta({
              description: 'Virtual device application ID, only present when the device is virtual',
            })
            .exactOptional(),
          externalId: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description: 'Virtual device external ID, only present when the device is virtual',
            })
            .exactOptional(),
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
        })
        .meta({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2TrackingId: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        type: z.string().min(1).max(50).exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            count: z
              .int()
              .min(0)
              .max(100)
              .default(100)
              .meta({ description: 'The number of items in the response.' })
              .exactOptional(),
            pageToken: z
              .string()
              .meta({
                description: 'A token that can be used to retrieve the next page of the response.',
              })
              .exactOptional(),
          }),
          z.object({
            data: z
              .object({})
              .meta({
                description:
                  'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
              })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            {
              data: {
                cargoId: ['123-456'],
                engines: [
                  'de7a0e9a-2e86-11e8-b20f-6c400892e894',
                  'dfee3968-2e86-11e8-b4e0-6c400892e894',
                ],
              },
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesV2TrackingId: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesV2TrackingIdBatch: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
        aliases: z
          .object({})
          .meta({
            description:
              'A map of key-value pairs where the key is the type of the\nalias and the value is an array of `externalId`s.\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2TrackingIdType: t.procedure
    .input(
      z.object({
        type: z.string().min(1).max(50),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            count: z
              .int()
              .min(0)
              .max(100)
              .default(100)
              .meta({ description: 'The number of items in the response.' })
              .exactOptional(),
            pageToken: z
              .string()
              .meta({
                description: 'A token that can be used to retrieve the next page of the response.',
              })
              .exactOptional(),
          }),
          z.object({
            data: z
              .object({})
              .meta({
                description:
                  'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
              })
              .exactOptional(),
          }),
        )
        .meta({ examples: [{ data: { cargoId: ['123-456'] } }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesV2TrackingIdType: t.procedure
    .input(
      z.object({
        type: z.string().min(1).max(50),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesV2TrackingIdTypeExternalId: t.procedure
    .input(
      z.object({
        type: z.string().min(1).max(50),
        externalId: z.string().min(1).max(50),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesV2TrackingIdTypeExternalId: t.procedure
    .input(
      z.object({
        type: z.string().min(1).max(50),
        externalId: z.string().min(1).max(50),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
