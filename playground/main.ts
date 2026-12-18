import { variablePrefix } from '../src/base'

const app = document.querySelector('#app')!
const example = {
  array: variablePrefix(['str'], 'prefix-'),
  object: variablePrefix({ str: 'str' }, 'prefix-'),
}
const output = document.createElement('pre')
output.textContent = JSON.stringify(example, null, 2)
app.append(output)
