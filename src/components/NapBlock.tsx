interface NapBlockProps {
  name: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  phone: string;
  email?: string;
  mapLink?: string;
}

export default function NapBlock({ name, address, phone, email, mapLink }: NapBlockProps) {
  const fullAddress = `${address.street}, ${address.city}, ${address.state} ${address.zipCode}`;
  
  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Visit Us</h3>
      <div className="space-y-2">
        <p className="font-medium">{name}</p>
        <address className="not-italic">
          <p>{address.street}</p>
          <p>{address.city}, {address.state} {address.zipCode}</p>
        </address>
        <p>
          <a 
            href={`tel:${phone}`} 
            className="text-blue-600 hover:text-blue-800"
          >
            {phone}
          </a>
        </p>
        {email && (
          <p>
            <a 
              href={`mailto:${email}`} 
              className="text-blue-600 hover:text-blue-800"
            >
              {email}
            </a>
          </p>
        )}
        {mapLink && (
          <p>
            <a 
              href={mapLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800"
            >
              View on Google Maps →
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
