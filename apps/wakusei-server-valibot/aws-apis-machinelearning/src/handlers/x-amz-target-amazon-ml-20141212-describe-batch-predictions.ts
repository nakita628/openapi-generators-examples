import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchPredictionFilterVariableSchema,
  ComparatorValueSchema,
  DescribeBatchPredictionsOutputSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetAmazonML20141212DescribeBatchPredictions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
    description:
      'Returns a list of <code>BatchPrediction</code> operations that match the search criteria in the request.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FilterVariable: v.optional(
        v.intersect([
          BatchPredictionFilterVariableSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use one of the following variables to filter a list of <code>BatchPrediction</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of the <code>BatchPrediction</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      EQ: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
            ),
          ),
        ]),
      ),
      GT: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The greater than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
            ),
          ),
        ]),
      ),
      LT: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The less than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
            ),
          ),
        ]),
      ),
      GE: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The greater than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
            ),
          ),
        ]),
      ),
      LE: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The less than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
            ),
          ),
        ]),
      ),
      NE: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The not equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
            ),
          ),
        ]),
      ),
      Prefix: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>Batch Prediction</code> operation could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>BatchPrediction</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>s.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeBatchPredictionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
