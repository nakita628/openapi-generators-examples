import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({
                group: v.optional(
                  v.pipe(
                    v.object({ id: v.string(), name: v.string() }),
                    v.description('Event group details'),
                  ),
                ),
                id: v.string(),
                name: v.string(),
              }),
              v.description('Event details'),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure
    .input(
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  account: v.pipe(
                    v.pipe(
                      v.partial(
                        v.looseObject({
                          accountId: v.pipe(
                            v.string(),
                            v.description('Unique identifier for the account in your database'),
                          ),
                          domain: v.pipe(
                            v.string(),
                            v.description(
                              'The domain associated with the account (e.g. acme-inc.com)',
                            ),
                          ),
                        }),
                      ),
                      v.check((input) => Object.keys(input).length >= 1),
                    ),
                    v.description('Account identification requires an accountId, domain or both'),
                  ),
                  user: v.pipe(
                    v.pipe(
                      v.partial(
                        v.looseObject({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the user'),
                          ),
                          userId: v.pipe(
                            v.string(),
                            v.description('Unique identifier for the user in your database'),
                          ),
                        }),
                      ),
                      v.check((input) => Object.keys(input).length >= 1),
                    ),
                    v.description('User identification requires a userId, email or both'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Event identification requires a user, account or both'),
          ),
          metadata: v.optional(
            v.pipe(
              v.record(v.string(), v.union([v.string(), v.boolean(), v.number()])),
              v.description(
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              ),
            ),
          ),
          name: v.string(),
          triggeredAt: v.optional(
            v.pipe(
              v.string(),
              v.description('If left blank this defaults to the current datetime'),
            ),
          ),
        }),
        v.description('Event for a user or an account'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({ message: v.string() }),
          v.description('The message specifies what is done'),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
