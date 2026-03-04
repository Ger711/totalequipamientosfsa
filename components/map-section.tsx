import { MapPin } from "lucide-react"

export function MapSection() {
  return (
    <section className="mx-auto my-10 w-[92%] max-w-[1600px]">
      <div className="overflow-hidden rounded-2xl border border-foreground/15 bg-card shadow-[0_15px_50px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-2.5 border-b border-foreground/8 bg-foreground/5 px-5 py-4">
          <MapPin className="h-4 w-4 text-brand" />
          <h3 className="text-base font-black uppercase tracking-[0.5px] text-foreground">
            Visitanos en nuestro local
          </h3>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1790.5100140339023!2d-58.19878469103476!3d-26.16347719762085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945caf2fb48055e7%3A0xad031bb303088c6d!2sTotal%20Equipamientos!5e0!3m2!1ses-419!2sar!4v1770488444821!5m2!1ses-419!2sar"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicacion de Total Equipamientos"
        />
      </div>
    </section>
  )
}
