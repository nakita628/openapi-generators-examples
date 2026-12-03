import { defineConfig } from 'wakusei'

// GitLab REST API 19.7, official OpenAPI spec:
// https://gitlab.com/gitlab-org/gitlab/-/blob/62176ddfe68402d99ff8ae3ae107c7fe2838e8ea/doc/api/openapi/openapi_v3.yaml
export default defineConfig({ input: 'https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
