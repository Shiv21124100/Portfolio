import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Mail, Phone } from "lucide-react";
import { Card } from "../ui/card";
import ContactForm from "../contact-form";
import Image from "next/image";
const Contact = () => {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-6">
            Let&apos;s <span className="text-primary">Connect</span>
          </h2>
          <p className="text-muted-foreground mb-8">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions.
          </p>
          <div className="mb-8 flex flex-wrap gap-3">
            <Button variant="outline" className="gap-2" asChild>
              <a href="mailto:ps1405440@gmail.com"><Mail className="h-4 w-4" /> ps1405440@gmail.com</a>
            </Button>
            <Button variant="outline" className="gap-2" asChild>
              <a href="tel:+916299118363"><Phone className="h-4 w-4" /> +91 62991 18363</a>
            </Button>
          </div>
          <Card className="px-6 py-6">
            <ContactForm />
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center items-center mt-20"
        >
          <Image
            src={"/contact.svg"}
            alt="Contact illustration"
            width={600}
            height={600}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
