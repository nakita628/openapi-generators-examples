import { os } from '@orpc/server'
import * as v from 'valibot'

export const postMacrosMacroIdRun = os
  .route({
    method: 'POST',
    path: '/macros/{macroId}/run',
    tags: ['Macros'],
    summary: 'Executes a macro.',
    description:
      'Runs a specified macro on a specified list of items ("list" variable in the macro code). The list of items can be empty if the macro doesn\'t use it. Additional custom parameters can be provided to the macro when necessary ("params" variable in the macro code).\n\n <BR>Note: Macros that support parameters can be also run from GUI (Views in Home Portal),so they should also handle the empty parameters map (e.g. by defining default values when parameters are not provided).',
    successStatus: 201,
  })
  .input(
    v.object({
      macroId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
