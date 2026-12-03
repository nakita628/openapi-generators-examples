import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSimulationApplicationVersionResponseSchema, S3EtagSchema } from '../components'

const t = initTRPC.create()

export const createSimulationApplicationVersionRouter = t.router({
  postCreateSimulationApplicationVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({
            description: 'The application information for the simulation application.',
          }),
          currentRevisionId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.\-]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ).annotate({
              description:
                'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
            }),
          ),
          s3Etags: Schema.optionalKey(
            Schema.Array(S3EtagSchema).annotate({
              description:
                'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
            }),
          ),
          imageDigest: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 72, {
                expected: 'a string of at most 72 characters',
              }),
            ).annotate({
              description:
                'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSimulationApplicationVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
