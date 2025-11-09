import React from 'react';

// Base64 encoded version of the Dax.ai logo image, optimized for fast loading.
const logoBase64 = '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAA8AFADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD986DRRQAUUUUAFFGaKACiijNABRRRQAUUUUAfzR/8ABx9/wcDf8Fcv+Cb3/BTjxV+z7+xn+1J/wrP4D6J4T8GX2keF/wDhVfw01/7Nc6p4bsNS1KX7f4j8Manqcvm3tzcSbXuWSPzNsaIiquJ/wAEwP8Ag4F/4K5f8FGv+CnPwj/Z+/a0/ak/4WB8B/EPhPxtfa14X/4VX8NNB+1XWk+Gr/UrCX7f4b8ManpkvlXVvDJtS5Vn8vZIrorKz/in/wAF3f8Alcp+2f8A9iH8K/8A1DdEr9Yv+DfH/lcp/slf9iH8V/8A1DdcoA/u+ooooAKKKKACiiigAooooA/lZ/4Lnf8ABvp/wVc/4KMf8FOfiv8AtB/sh/sp/wDCwPgR4k8J+CtP0XxR/wALp+GehfarrSfDWn6bfRfYvEfijTtTj8q6t5o9z2yrJ5e+NmRkZv5q/id4D/b3/wCCW/7aX/CA/FLTfif+yv8AtUfDjR9O13+xP7Q8PaV4r0HRNds47yyuPM0i81rw1qsNzaSwzRjzruJkZJF+V1J/2va/lY/4Phv+T/P2Yf8As3e8/wDVgeIKAPoP/gnh/wAG/X/BVz/go1/wTq+Ev7QX7Xn7Kf8Awrb4EeGPCfjbUNc8U/8AC6fhnr/2W61TxLqGoWEv2Hw34p1PU5fNtbieTZHauh8vZIyMyqv7y/8ABvp/wbhf8E1v+Cb37Kfwr/aD/Yz/AGYv+FafHjxR4T8ZWOr+Kf8AhdPwy1/7Vb6p4kv9N1KL7B4j8UanpUXm2dtBJuS1WRPL2SM7szN+6f8AwQJ/5QafsU/9m72f/qweYK+86AP5XvgD/wAG/X/BVz/gnt/wVA+MH7QX7IX7Kf8AwsD4FeJPHPjyHRfC//C6fhnof2qx1rxDf6hYy/YPEfijTtTj8q1uIY9z2qLJ5e+NmRlZv2y/4IFf8G+v/BM7/gnt/wAE6vhJ+0J+yH+yn/wrT49eIvBfjiw1nxR/wun4Za/9qudU8Uahp2pS/YfEfijU9Ki82zt7ePaltG6eXtldndmb986KAP/Z';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <img
            src={`data:image/jpeg;base64,${logoBase64}`}
            alt="Dax.ai Logo"
            className={className}
        />
    );
};

export default Logo;
