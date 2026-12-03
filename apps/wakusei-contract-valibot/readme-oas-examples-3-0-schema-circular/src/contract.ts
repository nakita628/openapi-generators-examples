import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ZoneRulesSchema } from './components'

export const contract = {
  putNestedTest: oc
    .route({ method: 'PUT', path: '/nestedTest' })
    .input(
      v.partial(
        v.object({
          foo: v.string(),
          arr: v.array(
            v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.string())))))))),
          ),
          obj: v.partial(
            v.object({
              ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
                v.partial(
                  v.object({
                    fooa: v.partial(
                      v.object({ 'foob:': v.partial(v.object({ fooc: v.string() })) }),
                    ),
                  }),
                ),
            }),
          ),
        }),
      ),
    ),
  putCircular: oc.route({
    method: 'PUT',
    path: '/circular',
    successDescription: 'Successfully processed.',
  }),
  postNotQuiteCircular: oc
    .route({
      method: 'POST',
      path: '/not-quite-circular',
      description:
        'This is a schema that is technically circular, but not in a way that will cause infinite recursion when processing it.',
      successDescription: 'successful operation',
    })
    .input(v.partial(v.object({ rules: ZoneRulesSchema }))),
}
