import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const largedataRouter = t.router({
  postLargedataV4: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            description: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
              v.description('Large data object description'),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Large data object name'),
            ),
          }),
        ),
        v.description('Data upload creation request'),
        v.metadata({
          examples: [{ description: 'Description for my large data', name: 'My large data' }],
        }),
      ),
    )
    .output(
      v.pipe(
        v.object({
          dataId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Large data object identifier'),
          ),
        }),
        v.description('Response to data upload creation request'),
        v.metadata({ examples: [{ dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DevicesTrackingIdMetadata: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
      }),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('Number of items returned in the response'),
        ),
        items: v.array(
          v.pipe(
            v.object({
              completedAt: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Time when data upload was completed'),
                ),
              ),
              createdAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Time when data upload was created'),
              ),
              dataId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ),
                v.description('Large data object identifier'),
              ),
              description: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
                  v.description('Large data object description'),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('Large data object name'),
                ),
              ),
              numberOfParts: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of parts'),
              ),
              size: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description('Total size of the data in bytes'),
                ),
              ),
              status: v.pipe(
                v.picklist(['preparing', 'pending', 'ongoing', 'completed', 'failed']),
                v.description('State of the data upload'),
              ),
              trackingId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('ID of the device that produced this data'),
              ),
            }),
            v.description('Metadata for a large data object'),
            v.metadata({
              examples: [
                {
                  completedAt: '2021-05-28T12:10:00Z',
                  createdAt: '2021-05-28T11:40:00Z',
                  dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
                  description: 'Description for my large data',
                  name: 'My large data',
                  numberOfParts: 5,
                  size: 10000,
                  status: 'completed',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                },
              ],
            }),
          ),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of items as specified in request'),
        ),
        nextPageToken: v.optional(
          v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4Version: t.procedure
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
  postLargedataV4DataId: t.procedure
    .input(
      v.object({
        dataId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Large data object identifier'),
        ),
        abort: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Flag telling if the data upload should be aborted'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLargedataV4DataId: t.procedure
    .input(
      v.object({
        dataId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Large data object identifier'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdData: t.procedure
    .input(
      v.object({
        dataId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Large data object identifier'),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Byte offset to the data to be downloaded (inclusive, starts at zero)'),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10485760)),
            v.description('Number of bytes of the data to download'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdMetadata: t.procedure
    .input(
      v.object({
        dataId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Large data object identifier'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          completedAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time when data upload was completed'),
            ),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time when data upload was created'),
          ),
          dataId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Large data object identifier'),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
              v.description('Large data object description'),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Large data object name'),
            ),
          ),
          numberOfParts: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of parts')),
          size: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('Total size of the data in bytes'),
            ),
          ),
          status: v.pipe(
            v.picklist(['preparing', 'pending', 'ongoing', 'completed', 'failed']),
            v.description('State of the data upload'),
          ),
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('ID of the device that produced this data'),
          ),
        }),
        v.description('Metadata for a large data object'),
        v.metadata({
          examples: [
            {
              completedAt: '2021-05-28T12:10:00Z',
              createdAt: '2021-05-28T11:40:00Z',
              dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
              description: 'Description for my large data',
              name: 'My large data',
              numberOfParts: 5,
              size: 10000,
              status: 'completed',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdParts: t.procedure
    .input(
      v.object({
        dataId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Large data object identifier'),
        ),
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
      }),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('Number of items returned in the response'),
        ),
        items: v.array(
          v.pipe(
            v.partial(
              v.object({
                md5: v.pipe(
                  v.pipe(v.string(), v.codePoints(32)),
                  v.description('MD5 digest of the data (hexadecimal representation)'),
                ),
                partNumber: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
                  v.description('Part number for a large data object'),
                ),
                size: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description('Part size in bytes'),
                ),
                status: v.pipe(
                  v.picklist(['pending', 'ongoing', 'completed', 'failed']),
                  v.description('State of the data part upload'),
                ),
              }),
            ),
            v.description('Information about uploaded part'),
            v.metadata({
              examples: [
                {
                  md5: 'b026324c6904b2a9cb4b88d6d61c81d1',
                  partNumber: 1,
                  size: 1,
                  status: 'completed',
                },
              ],
            }),
          ),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of items as specified in request'),
        ),
        nextPageToken: v.optional(
          v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLargedataV4DataIdPartsPartNumber: t.procedure
    .input(
      v.object({
        dataId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Large data object identifier'),
        ),
        partNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          v.description('Part number for a large data object'),
        ),
        md5: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(32)),
            v.description('MD5 digest of the data (hexadecimal representation)'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
