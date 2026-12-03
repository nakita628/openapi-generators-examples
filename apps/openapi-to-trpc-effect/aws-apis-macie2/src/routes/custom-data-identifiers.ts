import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetCustomDataIdentifiersResponseSchema,
  CreateCustomDataIdentifierResponseSchema,
  DeleteCustomDataIdentifierResponseSchema,
  GetCustomDataIdentifierResponseSchema,
  ListCustomDataIdentifiersResponseSchema,
  SeverityLevelSchema,
  StringSchema,
  TestCustomDataIdentifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const customDataIdentifiersRouter = t.router({
  postCustomDataIdentifiersGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetCustomDataIdentifiersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomDataIdentifiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
            }),
          ),
          ignoreWords: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
            }),
          ),
          keywords: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
            }),
          ),
          maximumMatchDistance: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
            }),
          ),
          name: Schema.String.annotate({
            description:
              "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          }),
          regex: Schema.String.annotate({
            description:
              'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
          }),
          severityLevels: Schema.optionalKey(
            Schema.Array(SeverityLevelSchema).annotate({
              description:
                "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCustomDataIdentifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomDataIdentifiersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetCustomDataIdentifierResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomDataIdentifiersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteCustomDataIdentifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomDataIdentifiersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCustomDataIdentifiersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomDataIdentifiersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignoreWords: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
            }),
          ),
          keywords: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
            }),
          ),
          maximumMatchDistance: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
            }),
          ),
          regex: Schema.String.annotate({
            description:
              'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
          }),
          sampleText: Schema.String.annotate({
            description:
              'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestCustomDataIdentifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
