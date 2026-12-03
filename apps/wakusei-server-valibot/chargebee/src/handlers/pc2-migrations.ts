import { os } from '@orpc/server'
import * as v from 'valibot'
import { Pc2MigrationSchema } from '../components'

export const postPc2MigrationsPc2MigrationIdContactSupport = os
  .route({
    method: 'POST',
    path: '/pc2_migrations/{pc2-migration-id}/contact_support',
    tags: ['pc2_migrations'],
    summary: 'Contact_support a pc2_migration',
  })
  .input(v.object({ 'pc2-migration-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        pc2_migration: v.pipe(
          Pc2MigrationSchema,
          v.description('Resource object representing pc2_migration'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPc2MigrationsPc2MigrationId = os
  .route({
    method: 'GET',
    path: '/pc2_migrations/{pc2-migration-id}',
    tags: ['pc2_migrations'],
    summary: 'Retrieve a pc2 migration',
  })
  .input(v.object({ 'pc2-migration-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        pc2_migration: v.pipe(
          Pc2MigrationSchema,
          v.description('Resource object representing pc2_migration'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2Migrations = os
  .route({
    method: 'POST',
    path: '/pc2_migrations',
    tags: ['pc2_migrations'],
    summary: 'Create a pc2_migration',
  })
  .output(
    v.pipe(
      v.object({
        pc2_migration: v.pipe(
          Pc2MigrationSchema,
          v.description('Resource object representing pc2_migration'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationsPc2MigrationIdInitiate = os
  .route({
    method: 'POST',
    path: '/pc2_migrations/{pc2-migration-id}/initiate',
    tags: ['pc2_migrations'],
    summary: 'Initiate a pc2_migration',
  })
  .input(v.object({ 'pc2-migration-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        pc2_migration: v.pipe(
          Pc2MigrationSchema,
          v.description('Resource object representing pc2_migration'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
