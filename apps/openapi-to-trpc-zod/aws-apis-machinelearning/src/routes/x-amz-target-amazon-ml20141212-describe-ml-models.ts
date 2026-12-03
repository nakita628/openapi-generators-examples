import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComparatorValueSchema,
  DescribeMLModelsOutputSchema,
  MLModelFilterVariableSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DescribeMLModelsRouter = t.router({
  postXAmzTargetAmazonML20141212DescribeMLModels: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FilterVariable: z
          .intersection(
            MLModelFilterVariableSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Use one of the following variables to filter a list of <code>MLModel</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>MLModel</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>MLModel</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>MLModel</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>MLModel</code> creation.</p> </li> <li> <p> <code>TrainingDataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used to train one or more <code>MLModel</code>.</p> </li> <li> <p> <code>RealtimeEndpointStatus</code> - Sets the search criteria to the <code>MLModel</code> real-time endpoint status.</p> </li> <li> <p> <code>MLModelType</code> - Sets the search criteria to <code>MLModel</code> type: binary, regression, or multi-class.</p> </li> <li> <p> <code>Algorithm</code> - Sets the search criteria to the algorithm that the <code>MLModel</code> uses.</p> </li> <li> <p> <code>TrainingDataURI</code> - Sets the search criteria to the data file(s) used in training a <code>MLModel</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        EQ: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
              }),
          )
          .exactOptional(),
        GT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
              }),
          )
          .exactOptional(),
        LT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
              }),
          )
          .exactOptional(),
        GE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
              }),
          )
          .exactOptional(),
        LE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
              }),
          )
          .exactOptional(),
        NE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The not equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
              }),
          )
          .exactOptional(),
        Prefix: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>MLModel</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>MLModel</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMLModelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
