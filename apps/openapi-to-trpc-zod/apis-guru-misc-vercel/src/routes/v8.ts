import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v8Router = t.router({
  postV8Artifacts: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        hashes: z.array(z.string()).meta({ description: 'artifact hashes' }),
      }),
    )
    .output(
      z.record(
        z.string(),
        z
          .xor([
            z.object({
              size: z.number(),
              tag: z.string().exactOptional(),
              taskDurationMs: z.number(),
            }),
            z.object({ message: z.string(), name: z.string(), stack: z.string().exactOptional() }),
          ])
          .nullable(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV8ArtifactsEvents: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        body: z.array(
          z.strictObject({
            duration: z
              .number()
              .meta({
                description:
                  'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
                examples: [400],
              })
              .exactOptional(),
            event: z
              .enum(['HIT', 'MISS'])
              .meta({
                description:
                  'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
              }),
            hash: z
              .string()
              .meta({
                description: 'The artifact hash',
                examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
              }),
            sessionId: z
              .string()
              .meta({
                description:
                  'A UUID (universally unique identifer) for the session that generated this event.',
              }),
            source: z
              .enum(['LOCAL', 'REMOTE'])
              .meta({
                description:
                  "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV8ArtifactsStatus: t.procedure
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(z.object({ status: z.enum(['disabled', 'enabled', 'over_limit', 'paused']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV8ArtifactsHash: t.procedure
    .input(
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .any()
        .meta({
          description: 'An octet stream response that will be piped to the response stream.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV8ArtifactsHash: t.procedure
    .input(
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        urls: z
          .array(z.string())
          .meta({
            description: 'Array of URLs where the artifact was updated',
            examples: [['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV8ArtifactsHash: t.procedure
    .input(
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        teamId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
