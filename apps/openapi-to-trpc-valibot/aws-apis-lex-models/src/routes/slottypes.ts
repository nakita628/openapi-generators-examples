import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateSlotTypeVersionResponseSchema,
  EnumerationValueSchema,
  GetSlotTypeResponseSchema,
  GetSlotTypeVersionsResponseSchema,
  GetSlotTypesResponseSchema,
  PutSlotTypeResponseSchema,
  SlotTypeConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const slottypesRouter = t.router({
  postSlottypesNameVersions: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
            ),
          ),
        ),
      }),
    )
    .output(CreateSlotTypeVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSlottypesName: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSlottypesNameVersionVersion: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlottypesNameVersionsVersion: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        version: v.pipe(
          v.string(),
          v.regex(/\$LATEST|[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(GetSlotTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlottypesNameVersions: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
      }),
    )
    .output(GetSlotTypeVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlottypes: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          nameContains: v.pipe(
            v.string(),
            v.regex(/^([A-Za-z]_?)+$/),
            v.minCodePoints(1),
            v.maxCodePoints(100),
          ),
        }),
      ),
    )
    .output(GetSlotTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlottypesNameVersionsLATEST: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
            v.description('A description of the slot type.'),
          ),
        ),
        enumerationValues: v.optional(
          v.pipe(
            v.pipe(v.array(EnumerationValueSchema), v.minLength(0), v.maxLength(10000)),
            v.description(
              "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
            ),
          ),
        ),
        checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
            ),
          ),
        ),
        valueSelectionStrategy: v.optional(
          v.pipe(
            v.picklist(['ORIGINAL_VALUE', 'TOP_RESOLUTION']),
            v.description(
              "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
            ),
          ),
        ),
        createVersion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
            ),
          ),
        ),
        parentSlotTypeSignature: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^((AMAZON\.)_?|[A-Za-z]_?)+/),
              v.minCodePoints(1),
              v.maxCodePoints(100),
            ),
            v.description(
              '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
            ),
          ),
        ),
        slotTypeConfigurations: v.optional(
          v.pipe(
            v.pipe(v.array(SlotTypeConfigurationSchema), v.minLength(0), v.maxLength(10)),
            v.description(
              'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
            ),
          ),
        ),
      }),
    )
    .output(PutSlotTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
