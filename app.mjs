import { readFileSync } from 'node:fs'

function analyze({height,run,minRise,maxRise,minTread}){
  if(![height,run,minRise,maxRise,minTread].every(x=>typeof x==='number'&&Number.isFinite(x)&&x>0)||minRise>maxRise||height/minRise>10000)
    throw new Error('Invalid planning dimensions')
  const candidates=[], midpoint=(minRise+maxRise)/2
  const max=Math.min(Math.floor(height/minRise),Math.floor(run/minTread)+1)
  for(let risers=Math.max(2,Math.ceil(height/maxRise));risers<=max;risers++)
    candidates.push({risers,rise:height/risers,tread:run/(risers-1)})
  candidates.sort((a,b)=>Math.abs(a.rise-midpoint)-Math.abs(b.rise-midpoint)||a.risers-b.risers)
  return {choices:candidates.length,recommendedRisers:candidates[0]?.risers??null,candidates}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
