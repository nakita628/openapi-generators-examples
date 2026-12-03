import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DateArrayOptionsSchema,
  DateOptionsSchema,
  DoubleArrayOptionsSchema,
  DoubleOptionsSchema,
  DynamicFieldNameSchema,
  IndexFieldTypeSchema,
  IntArrayOptionsSchema,
  IntOptionsSchema,
  LatLonOptionsSchema,
  LiteralArrayOptionsSchema,
  LiteralOptionsSchema,
  TextArrayOptionsSchema,
  TextOptionsSchema,
} from '../components'

export const getActionDefineIndexField = os
  .route({
    method: 'GET',
    path: '/#Action=DefineIndexField',
    description:
      'Configures an <code><a>IndexField</a></code> for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the <code><a>IndexFieldType</a></code>. If the field exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DomainName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
        v.description(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      ),
      IndexField: v.pipe(
        v.object({
          IndexFieldName: v.intersect([
            DynamicFieldNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
              ),
            ),
          ]),
          IndexFieldType: IndexFieldTypeSchema,
          IntOptions: v.optional(IntOptionsSchema),
          DoubleOptions: v.optional(DoubleOptionsSchema),
          LiteralOptions: v.optional(LiteralOptionsSchema),
          TextOptions: v.optional(TextOptionsSchema),
          DateOptions: v.optional(DateOptionsSchema),
          LatLonOptions: v.optional(LatLonOptionsSchema),
          IntArrayOptions: v.optional(IntArrayOptionsSchema),
          DoubleArrayOptions: v.optional(DoubleArrayOptionsSchema),
          LiteralArrayOptions: v.optional(LiteralArrayOptionsSchema),
          TextArrayOptions: v.optional(TextArrayOptionsSchema),
          DateArrayOptions: v.optional(DateArrayOptionsSchema),
        }),
        v.description(
          'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
        ),
      ),
      Action: v.literal('DefineIndexField'),
      Version: v.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDefineIndexField = os
  .route({
    method: 'POST',
    path: '/#Action=DefineIndexField',
    description:
      'Configures an <code><a>IndexField</a></code> for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the <code><a>IndexFieldType</a></code>. If the field exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DefineIndexField'), Version: v.literal('2013-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
