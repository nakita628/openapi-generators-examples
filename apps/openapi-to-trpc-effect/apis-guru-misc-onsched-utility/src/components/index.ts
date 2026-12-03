import { Schema } from 'effect'

export const ThreadPoolInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    availableCompletionThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    availableWorkerThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxCompletionThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxWorkerThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minCompletionThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minWorkerThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    occupiedCompletionThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    occupiedWorkerThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'availableCompletionThreads',
        'availableWorkerThreads',
        'maxCompletionThreads',
        'maxWorkerThreads',
        'minCompletionThreads',
        'minWorkerThreads',
        'occupiedCompletionThreads',
        'occupiedWorkerThreads',
      ].includes(key),
    ),
  ),
)

export type ThreadPoolInfoSchema = Schema.Schema.Type<typeof ThreadPoolInfoSchema>
