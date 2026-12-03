import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRobotResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createRobotRouter = t.router({
  postCreateRobot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name for the robot.' }),
          architecture: Schema.Literals(['X86_64', 'ARM64', 'ARMHF']).annotate({
            description: 'The target architecture of the robot.',
          }),
          greengrassGroupId: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({ description: 'The Greengrass group id.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'A map that contains tag keys and tag values that are attached to the robot.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRobotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
