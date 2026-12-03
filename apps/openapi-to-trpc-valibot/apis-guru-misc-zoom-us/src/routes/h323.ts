import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const h323Router = t.router({
  getH323Devices: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        page_number: v.optional(v.pipe(v.number(), v.integer()), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              next_page_token: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                  ),
                ),
              ),
              page_count: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of pages returned for the request made.'),
                ),
              ),
              page_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1),
                v.description(
                  '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                ),
              ),
              page_size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                v.description('The number of records returned with a single API call.'),
              ),
              total_records: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total number of all the records available across pages.'),
                ),
              ),
            }),
            v.description('Pagination Object.'),
          ),
          v.partial(
            v.object({
              devices: v.pipe(
                v.array(
                  v.intersect([
                    v.partial(v.object({ id: v.pipe(v.string(), v.description('Device ID.')) })),
                    v.pipe(
                      v.object({
                        encryption: v.pipe(
                          v.picklist(['auto', 'yes', 'no']),
                          v.description(
                            'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                          ),
                        ),
                        ip: v.pipe(v.string(), v.description('Device IP.')),
                        name: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(64)),
                          v.description('Device name.'),
                        ),
                        protocol: v.pipe(
                          v.picklist(['H.323', 'SIP']),
                          v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
                        ),
                      }),
                      v.description('The H.323/SIP device object.'),
                    ),
                  ]),
                ),
                v.description('List of H.323/SIP Device objects.'),
              ),
            }),
          ),
        ]),
        v.description('List of H.323/SIP Devices.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postH323Devices: t.procedure
    .input(
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    )
    .output(
      v.intersect([
        v.partial(v.object({ id: v.pipe(v.string(), v.description('Device ID.')) })),
        v.pipe(
          v.object({
            encryption: v.pipe(
              v.picklist(['auto', 'yes', 'no']),
              v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
            ),
            ip: v.pipe(v.string(), v.description('Device IP.')),
            name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
            protocol: v.pipe(
              v.picklist(['H.323', 'SIP']),
              v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
            ),
          }),
          v.description('The H.323/SIP device object.'),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteH323DevicesDeviceId: t.procedure.input(v.object({ deviceId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchH323DevicesDeviceId: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        encryption: v.pipe(
          v.picklist(['auto', 'yes', 'no']),
          v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
        ),
        ip: v.pipe(v.string(), v.description('Device IP.')),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
        protocol: v.pipe(
          v.picklist(['H.323', 'SIP']),
          v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
