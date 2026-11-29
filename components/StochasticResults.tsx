
import { stochasticResults as data } from '../lib/content';

const plots = [
  {
    title: 'White Noise',
    series: '/images/stochastic/white_noise.png',
    acf: '/images/stochastic/white_noise_acf.png'
  },
  {
    title: 'Random Walk',
    series: '/images/stochastic/random_walk.png',
    acf: '/images/stochastic/random_walk_acf.png'
  },
  {
    title: 'Differenced Random Walk',
    series: '/images/stochastic/differenced_random_walk.png',
    acf: '/images/stochastic/differenced_random_walk_acf.png'
  },
  {
    title: 'AR(1) Process',
    series: '/images/stochastic/ar1.png',
    acf: '/images/stochastic/ar1_acf.png'
  }
];

const settings = [
  { label: 'Observations', value: data.observations },
  { label: 'Random seed', value: data.seed },
  { label: 'AR coefficient (φ)', value: data.arCoefficient },
  { label: 'Significance level', value: data.significanceLevel }
];

export default function StochasticResults() {
  return (
    <div style={{ marginTop: '28px' }}>

      {/* Simulation settings */}

      <h3>Simulation settings</h3>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '12px',
          margin: '16px 0 32px'
        }}
      >
        {settings.map(item => (
          <div
            key={item.label}
            style={{
              border: '1px solid #d5ddd7',
              borderRadius: '8px',
              padding: '18px'
            }}
          >
            <div style={{ fontSize: '12px', opacity: 0.75 }}>
              {item.label}
            </div>

            <div
              style={{
                fontSize: '26px',
                fontWeight: 600,
                color: '#2f6254',
                marginTop: '6px'
              }}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Time series plots */}

      <h3>Time Series Simulation</h3>

      <div
        style={{
          display: 'grid',
          gap: '20px',
          margin: '20px 0 32px'
        }}
      >
        {plots.map(plot => (
          <figure
            key={plot.title}
            style={{
              margin: 0,
              border: '1px solid #d5ddd7',
              borderRadius: '8px',
              overflow: 'hidden',
              background: '#ffffff'
            }}
          >
            <img
              src={plot.series}
              alt={plot.title}
              loading="lazy"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block'
              }}
            />
          </figure>
        ))}
      </div>

      {/* Stationarity analysis */}

      <h3>Stationarity Analysis</h3>

      <p>
        Augmented Dickey-Fuller tests were conducted
        at a 5% significance level.
      </p>

      <div
        style={{
          overflowX: 'auto',
          margin: '20px 0 32px'
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '13px',
            textAlign: 'left'
          }}
        >
          <thead>
            <tr
              style={{
                background: '#e8eee9',
                color: '#2f6254'
              }}
            >
              {[
                'Process',
                'ADF statistic',
                'p-value',
                'Unit root'
              ].map(label => (
                <th
                  key={label}
                  style={{ padding: '12px 10px' }}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.adfTests.map(test => (
              <tr
                key={test.process}
                style={{
                  borderBottom: '1px solid #d5ddd7'
                }}
              >
                <td style={{ padding: '12px 10px' }}>
                  {test.process}
                </td>

                <td style={{ padding: '12px 10px' }}>
                  {test.statistic.toFixed(4)}
                </td>

                <td style={{ padding: '12px 10px' }}>
                  {test.pValue}
                </td>

                <td
                  style={{
                    padding: '12px 10px',
                    color:
                      test.conclusion === 'Stationary'
                        ? '#2f6254'
                        : '#a05232',
                    fontWeight: 500
                  }}
                >
                  {test.conclusion === 'Stationary'
                    ? 'Rejected'
                    : 'Not rejected'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Autocorrelation analysis */}

      <h3>Autocorrelation Analysis</h3>

      <p>
        The autocorrelation functions illustrate the
        differences in temporal dependence between
        the simulated processes.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
          margin: '20px 0 32px'
        }}
      >
        {plots.map(plot => (
          <figure
            key={plot.title}
            style={{
              margin: 0,
              border: '1px solid #d5ddd7',
              borderRadius: '8px',
              overflow: 'hidden',
              background: '#ffffff'
            }}
          >
            <img
              src={plot.acf}
              alt={`Autocorrelation of ${plot.title}`}
              loading="lazy"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block'
              }}
            />
          </figure>
        ))}
      </div>

      {/* Source code */}

      <h3>Source Code</h3>

      <p>
        The complete simulation, statistical analysis
        and visualisations are available in the
        Python notebook.
      </p>

      <div className="actions">
        <a
          className="primary"
          href={data.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          View project on GitHub ↗
        </a>
      </div>

    </div>
  );
}
