import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const serviceDependenciesRouter = t.router({
  postServiceDependenciesAssociate: t.procedure
    .input(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the dependent service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the supporting service.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of all service dependencies to be created.'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the technical service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the technical service.',
                    ),
                  ),
                  id: v.string(),
                  type: v.string(),
                }),
              ),
            ),
            v.description("List of all the technical service's dependencies"),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDependenciesBusinessServicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the Business Service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the Business Service.',
                    ),
                  ),
                  id: v.string(),
                  type: v.string(),
                }),
              ),
            ),
            v.description("List of all the Business Service's dependencies."),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceDependenciesDisassociate: t.procedure
    .input(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the dependent service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the supporting service.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of all service dependencies to be deleted.'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the technical service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the technical service.',
                    ),
                  ),
                  id: v.string(),
                  type: v.string(),
                }),
              ),
            ),
            v.description("List of all the technical service's dependencies"),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDependenciesTechnicalServicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the technical service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the technical service.',
                    ),
                  ),
                  id: v.string(),
                  type: v.string(),
                }),
              ),
            ),
            v.description("List of all the technical service's dependencies"),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
