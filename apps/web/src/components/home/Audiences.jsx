import { AUDIENCES } from '../../data/services';
import Container from '../ui/Container';

// Who I work with: kept to one line each so the page stays light
const Audiences = () => (
  <section aria-labelledby="audiences-title" className="pt-2 lg:pt-4">
    <Container>
      <h2 id="audiences-title" className="eyebrow reveal mb-5">
        Who I work with
      </h2>
      <ul className="reveal grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        {AUDIENCES.map((a) => (
          <li key={a.name} className="bg-paper p-6">
            <h3 className="text-lg font-bold tracking-tight text-ink">{a.name}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{a.text}</p>
          </li>
        ))}
      </ul>
      <p className="reveal mt-4 text-sm text-muted">
        Projects are contracted through Teevexa Ltd, a registered government supplier.
      </p>
    </Container>
  </section>
);

export default Audiences;
