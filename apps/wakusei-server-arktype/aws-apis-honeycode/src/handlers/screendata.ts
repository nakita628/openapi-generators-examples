import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetScreenDataResultSchema, VariableValueSchema } from '../components'

export const postScreendata = os
  .route({
    method: 'POST',
    path: '/screendata',
    description:
      ' The GetScreenData API allows retrieval of data from a screen in a Honeycode app. The API allows setting local variables in the screen to filter, sort or otherwise affect what will be displayed on the screen. ',
    successDescription: 'Success',
  })
  .input(
    type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the workbook that contains the screen.'),
      appId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the app that contains the screen.'),
      screenId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the screen.'),
      'variables?': type({ '[string]': VariableValueSchema }).describe(
        ' Variables are optional and are needed only if the screen requires them to render correctly. Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. ',
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        "<p> The number of results to be returned on a single page. Specify a number between 1 and 100. The maximum value is 100. </p> <p> This parameter is optional. If you don't specify this parameter, the default page size is 100. </p>",
      ),
      'nextToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        ),
    }),
  )
  .output(GetScreenDataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
