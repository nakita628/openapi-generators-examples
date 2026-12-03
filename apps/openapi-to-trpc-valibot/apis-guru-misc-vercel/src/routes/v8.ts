import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v8Router = t.router({
  postV8Artifacts: t.procedure
    .input(
      v.object({
        teamId: v.optional(v.string()),
        hashes: v.pipe(v.array(v.string()), v.description('artifact hashes')),
      }),
    )
    .output(
      v.record(
        v.string(),
        v.nullable(
          v.union([
            v.object({ size: v.number(), tag: v.optional(v.string()), taskDurationMs: v.number() }),
            v.object({ message: v.string(), name: v.string(), stack: v.optional(v.string()) }),
          ]),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV8ArtifactsEvents: t.procedure
    .input(
      v.object({
        teamId: v.optional(v.string()),
        body: v.array(
          v.strictObject({
            duration: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
                ),
                v.metadata({ examples: [400] }),
              ),
            ),
            event: v.pipe(
              v.picklist(['HIT', 'MISS']),
              v.description(
                'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
              ),
            ),
            hash: v.pipe(
              v.string(),
              v.description('The artifact hash'),
              v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
            ),
            sessionId: v.pipe(
              v.string(),
              v.description(
                'A UUID (universally unique identifer) for the session that generated this event.',
              ),
            ),
            source: v.pipe(
              v.picklist(['LOCAL', 'REMOTE']),
              v.description(
                "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
              ),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV8ArtifactsStatus: t.procedure
    .input(v.partial(v.object({ teamId: v.string() })))
    .output(v.object({ status: v.picklist(['disabled', 'enabled', 'over_limit', 'paused']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV8ArtifactsHash: t.procedure
    .input(
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.any(),
        v.description('An octet stream response that will be piped to the response stream.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV8ArtifactsHash: t.procedure
    .input(
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        urls: v.pipe(
          v.array(v.string()),
          v.description('Array of URLs where the artifact was updated'),
          v.metadata({
            examples: [['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV8ArtifactsHash: t.procedure
    .input(
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
