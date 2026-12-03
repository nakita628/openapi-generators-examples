import { os } from '@orpc/server'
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

export const postSlottypesNameVersions = os
  .route({
    method: 'POST',
    path: '/slottypes/{name}/versions',
    description:
      "<p>Creates a new version of a slot type based on the <code>$LATEST</code> version of the specified slot type. If the <code>$LATEST</code> version of this resource has not changed since the last version that you created, Amazon Lex doesn't create a new version. It returns the last version that you created. </p> <note> <p>You can update only the <code>$LATEST</code> version of a slot type. You can't update the numbered versions that you create with the <code>CreateSlotTypeVersion</code> operation.</p> </note> <p>When you create a version of a slot type, Amazon Lex sets the version to 1. Subsequent versions increment by 1. For more information, see <a>versioning-intro</a>. </p> <p>This operation requires permissions for the <code>lex:CreateSlotTypeVersion</code> action.</p>",
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSlottypesName = os
  .route({
    method: 'DELETE',
    path: '/slottypes/{name}',
    description:
      '<p>Deletes all versions of the slot type, including the <code>$LATEST</code> version. To delete a specific version of the slot type, use the <a>DeleteSlotTypeVersion</a> operation.</p> <p> You can delete a version of a slot type only if it is not referenced. To delete a slot type that is referred to in one or more intents, you must remove those references first. </p> <note> <p> If you get the <code>ResourceInUseException</code> exception, the exception provides an example reference that shows the intent where the slot type is referenced. To remove the reference to the slot type, either update the intent or delete it. If you get the same exception when you attempt to delete the slot type again, repeat until the slot type has no references and the <code>DeleteSlotType</code> call is successful. </p> </note> <p>This operation requires permission for the <code>lex:DeleteSlotType</code> action.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSlottypesNameVersionVersion = os
  .route({
    method: 'DELETE',
    path: '/slottypes/{name}/version/{version}',
    description:
      '<p>Deletes a specific version of a slot type. To delete all versions of a slot type, use the <a>DeleteSlotType</a> operation. </p> <p>This operation requires permissions for the <code>lex:DeleteSlotTypeVersion</code> action.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlottypesNameVersionsVersion = os
  .route({
    method: 'GET',
    path: '/slottypes/{name}/versions/{version}',
    description:
      '<p>Returns information about a specific version of a slot type. In addition to specifying the slot type name, you must specify the slot type version.</p> <p>This operation requires permissions for the <code>lex:GetSlotType</code> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlottypesNameVersions = os
  .route({
    method: 'GET',
    path: '/slottypes/{name}/versions/',
    description:
      '<p>Gets information about all versions of a slot type.</p> <p>The <code>GetSlotTypeVersions</code> operation returns a <code>SlotTypeMetadata</code> object for each version of a slot type. For example, if a slot type has three numbered versions, the <code>GetSlotTypeVersions</code> operation returns four <code>SlotTypeMetadata</code> objects in the response, one for each numbered version and one for the <code>$LATEST</code> version. </p> <p>The <code>GetSlotTypeVersions</code> operation always returns at least one version, the <code>$LATEST</code> version.</p> <p>This operation requires permissions for the <code>lex:GetSlotTypeVersions</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(
        v.string(),
        v.regex(/^([A-Za-z]_?)+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
    }),
  )
  .output(GetSlotTypeVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlottypes = os
  .route({
    method: 'GET',
    path: '/slottypes/',
    description:
      "<p>Returns slot type information as follows: </p> <ul> <li> <p>If you specify the <code>nameContains</code> field, returns the <code>$LATEST</code> version of all slot types that contain the specified string.</p> </li> <li> <p> If you don't specify the <code>nameContains</code> field, returns information about the <code>$LATEST</code> version of all slot types. </p> </li> </ul> <p> The operation requires permission for the <code>lex:GetSlotTypes</code> action. </p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      nameContains: v.optional(
        v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
      ),
    }),
  )
  .output(GetSlotTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSlottypesNameVersionsLATEST = os
  .route({
    method: 'PUT',
    path: '/slottypes/{name}/versions/$LATEST',
    description:
      "<p>Creates a custom slot type or replaces an existing custom slot type.</p> <p>To create a custom slot type, specify a name for the slot type and a set of enumeration values, which are the values that a slot of this type can assume. For more information, see <a>how-it-works</a>.</p> <p>If you specify the name of an existing slot type, the fields in the request replace the existing values in the <code>$LATEST</code> version of the slot type. Amazon Lex removes the fields that you don't provide in the request. If you don't specify required fields, Amazon Lex throws an exception. When you update the <code>$LATEST</code> version of a slot type, if a bot uses the <code>$LATEST</code> version of an intent that contains the slot type, the bot's <code>status</code> field is set to <code>NOT_BUILT</code>.</p> <p>This operation requires permissions for the <code>lex:PutSlotType</code> action.</p>",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
