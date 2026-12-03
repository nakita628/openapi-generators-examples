import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliasesV2: t.procedure
    .input(
      v.object({
        type: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))),
        externalId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))),
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        after: v.optional(v.pipe(v.number(), v.minValue(0))),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            count: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
              v.description('The number of items in the response.'),
            ),
            pageToken: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A token that can be used to retrieve the next page of the response.',
                ),
              ),
            ),
          }),
          v.partial(
            v.object({
              data: v.array(
                v.object({
                  aliases: v.pipe(
                    v.object({}),
                    v.description(
                      'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
                    ),
                  ),
                  trackingId: v.string(),
                }),
              ),
            }),
          ),
        ]),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2TrackingId: t.procedure
    .input(
      v.object({
        type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        externalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          appId: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(8)),
              v.description(
                'Virtual device application ID, only present when the device is virtual',
              ),
            ),
          ),
          externalId: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Virtual device external ID, only present when the device is virtual'),
            ),
          ),
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            ),
          ),
        }),
        v.metadata({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2Version: t.procedure
    .output(
      v.pipe(
        v.any(),
        v.description(
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2TrackingId: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        type: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            count: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
              v.description('The number of items in the response.'),
            ),
            pageToken: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A token that can be used to retrieve the next page of the response.',
                ),
              ),
            ),
          }),
          v.partial(
            v.object({
              data: v.pipe(
                v.object({}),
                v.description(
                  'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
                ),
              ),
            }),
          ),
        ]),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesV2TrackingId: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesV2TrackingIdBatch: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        aliases: v.pipe(
          v.object({}),
          v.description(
            'A map of key-value pairs where the key is the type of the\nalias and the value is an array of `externalId`s.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesV2TrackingIdType: t.procedure
    .input(
      v.object({
        type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            count: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
              v.description('The number of items in the response.'),
            ),
            pageToken: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A token that can be used to retrieve the next page of the response.',
                ),
              ),
            ),
          }),
          v.partial(
            v.object({
              data: v.pipe(
                v.object({}),
                v.description(
                  'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
                ),
              ),
            }),
          ),
        ]),
        v.metadata({ examples: [{ data: { cargoId: ['123-456'] } }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesV2TrackingIdType: t.procedure
    .input(
      v.object({
        type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesV2TrackingIdTypeExternalId: t.procedure
    .input(
      v.object({
        type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        externalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesV2TrackingIdTypeExternalId: t.procedure
    .input(
      v.object({
        type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        externalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
